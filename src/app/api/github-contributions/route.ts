import { NextRequest, NextResponse } from "next/server";

type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

interface ContributionDay {
  color: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
  date: string;
}

interface NormalizedContributions {
  contributions: ContributionDay[][];
  totalContributions: number;
}

const LEVEL_MAP: Record<number, { level: ContributionLevel; color: string }> = {
  0: { level: "NONE", color: "#161b22" },
  1: { level: "FIRST_QUARTILE", color: "#3b0764" },
  2: { level: "SECOND_QUARTILE", color: "#6b21a8" },
  3: { level: "THIRD_QUARTILE", color: "#9333ea" },
  4: { level: "FOURTH_QUARTILE", color: "#c084fc" },
};

function groupIntoWeeks(days: ContributionDay[]): ContributionDay[][] {
  if (days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of sorted) {
    const dayOfWeek = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return weeks;
}

async function fetchFromJogruber(username: string): Promise<NormalizedContributions> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`Jogruber API responded with ${res.status}`);
  }

  const json: {
    total?: { lastYear?: number };
    contributions?: Array<{ date: string; count: number; level: number }>;
  } = await res.json();

  if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
    throw new Error("Empty contributions payload");
  }

  const days: ContributionDay[] = json.contributions.map((item) => {
    const mapped = LEVEL_MAP[item.level] ?? LEVEL_MAP[0];
    return {
      date: item.date,
      contributionCount: item.count,
      contributionLevel: mapped.level,
      color: mapped.color,
    };
  });

  const computedTotal = days.reduce((sum, d) => sum + d.contributionCount, 0);

  return {
    contributions: groupIntoWeeks(days),
    totalContributions: json.total?.lastYear ?? computedTotal,
  };
}

async function fetchFromGithubHtml(username: string): Promise<NormalizedContributions> {
  const res = await fetch(
    `https://github.com/users/${encodeURIComponent(username)}/contributions`,
    {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)",
        Accept: "text/html",
      },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`GitHub contributions page responded with ${res.status}`);
  }

  const html = await res.text();

  // Map tooltip counts keyed by cell id (e.g. for="contribution-day-component-0-0")
  const countById = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tooltipMatch: RegExpExecArray | null;
  while ((tooltipMatch = tooltipRegex.exec(html)) !== null) {
    const [, id, text] = tooltipMatch;
    const numMatch = text.match(/(\d+)\s+contribution/i);
    countById.set(id, numMatch ? Number.parseInt(numMatch[1], 10) : 0);
  }

  const days: ContributionDay[] = [];
  const cellRegex =
    /data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="([^"]+)"[^>]*data-level="(\d)"/g;
  let cellMatch: RegExpExecArray | null;
  while ((cellMatch = cellRegex.exec(html)) !== null) {
    const [, date, id, levelStr] = cellMatch;
    const levelNum = Number.parseInt(levelStr, 10);
    const mapped = LEVEL_MAP[levelNum] ?? LEVEL_MAP[0];
    days.push({
      date,
      contributionCount: countById.get(id) ?? (levelNum > 0 ? levelNum : 0),
      contributionLevel: mapped.level,
      color: mapped.color,
    });
  }

  if (days.length === 0) {
    throw new Error("Could not parse GitHub contribution cells");
  }

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const totalContributions = totalMatch
    ? Number.parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : days.reduce((sum, d) => sum + d.contributionCount, 0);

  return {
    contributions: groupIntoWeeks(days),
    totalContributions,
  };
}

export async function GET(request: NextRequest) {
  const rawUsername = request.nextUrl.searchParams.get("username") ?? "47combinator";
  const username = rawUsername.trim();

  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(username)) {
    return NextResponse.json({ error: "Invalid GitHub username" }, { status: 400 });
  }

  try {
    const data = await fetchFromJogruber(username);
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    try {
      const fallbackData = await fetchFromGithubHtml(username);
      return NextResponse.json(fallbackData, {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      });
    } catch (err) {
      return NextResponse.json(
        {
          error:
            err instanceof Error ? err.message : "Failed to fetch GitHub contributions",
        },
        { status: 502 }
      );
    }
  }
}
