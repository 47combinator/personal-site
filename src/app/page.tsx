"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AnimatedGradient } from "@/components/ui/animated-gradient";
import { CursorDrivenParticleTypography } from "@/components/ui/cursor-driven-particle-typography";
import { KineticTextReveal } from "@/components/ui/kinetic-text-reveal";
import { ScrollBasedVelocity } from "@/components/ui/scroll-based-velocity";
import { MagnetLines } from "@/components/ui/magnet-lines";
import { GithubCalendar } from "@/components/ui/github-calendar";
import { Signature } from "@/components/ui/signature";
import { CollectionSurfer, CollectionItem } from "@/components/ui/collection-surfer";
import { ScrollSplitCard } from "@/components/ui/scroll-split-card";
import {
  personalInfo, projects, research, skills,
  hackathons, velocityScrollWords, stats,
} from "@/lib/data";

/* ─── Animated Section Wrapper ─── */
function Section({ children, className = "", id }: {
  children: React.ReactNode; className?: string; id?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section ref={ref} id={id} className={`relative ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}

/* ─── Magnetic Dock Nav ─── */
function Nav() {
  const links = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Startup", href: "#startup" },
    { label: "Research", href: "#research" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-2 py-2 flex items-center gap-1"
    >
      {links.map((l) => (
        <motion.a key={l.href} href={l.href}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white rounded-full transition-colors duration-300 hover:bg-white/5">
          {l.label}
        </motion.a>
      ))}
      <motion.a href={`mailto:${personalInfo.email}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="ml-1 px-5 py-2 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-full transition-all duration-300">
        Hire Me
      </motion.a>
    </motion.nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <AnimatedGradient
        config={{
          preset: "custom",
          color1: "#09090b",
          color2: "#1a0533",
          color3: "#8B5CF6",
          rotation: -45,
          proportion: 60,
          scale: 0.5,
          speed: 10,
          distortion: 30,
          swirl: 60,
          swirlIterations: 10,
          softness: 100,
          offset: 200,
          shape: "Edge",
          shapeSize: 50,
        }}
        noise={{ opacity: 0.3, scale: 1.5 }}
        className="z-0"
      />

      <div className="relative z-10 flex flex-col items-center w-full max-w-6xl px-6">
        {/* Particle Typography Name — SPLIT INTO TWO LINES */}
        <div className="w-full h-[140px] md:h-[220px]">
          <CursorDrivenParticleTypography
            text="PRATYUSH"
            fontSize={160}
            fontFamily="Inter, sans-serif"
            particleSize={1.8}
            particleDensity={4}
            dispersionStrength={18}
            returnSpeed={0.06}
            color="#e4e4e7"
            className="min-h-0 h-full"
          />
        </div>
        <div className="w-full h-[140px] md:h-[220px] -mt-8 md:-mt-12">
          <CursorDrivenParticleTypography
            text="CHAUDHARI"
            fontSize={160}
            fontFamily="Inter, sans-serif"
            particleSize={1.8}
            particleDensity={4}
            dispersionStrength={18}
            returnSpeed={0.06}
            color="#e4e4e7"
            className="min-h-0 h-full"
          />
        </div>

        {/* Subtitle — brighter white text */}
        <div className="mt-2 text-center">
          <KineticTextReveal
            text="AI Safety Researcher  /  Published Author  /  Entrepreneur"
            className="text-lg md:text-xl font-medium text-zinc-200"
            stagger={0.06}
            delay={0.8}
            direction="up"
            distance={16}
          />
        </div>

        {/* Quote — brighter */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-6 text-sm md:text-base text-zinc-300 font-mono max-w-xl text-center"
        >
          &ldquo;{personalInfo.bio}&rdquo;
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a href="#projects"
            className="px-8 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
            View Projects
          </a>
          <a href="#research"
            className="px-8 py-3 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300">
            Read Research
          </a>
          <a href={`https://github.com/${personalInfo.githubUsername}`} target="_blank" rel="noopener noreferrer"
            className="px-8 py-3 rounded-full border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border-2 border-zinc-600 flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-zinc-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Velocity Scroll Banner ─── */
function VelocityBanner() {
  return (
    <div className="relative py-8 md:py-12 overflow-hidden border-y border-zinc-800/50"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
      }}>
      <ScrollBasedVelocity
        text={velocityScrollWords.join("  \u00B7  ")}
        default_velocity={1}
        className="font-mono text-2xl md:text-4xl font-bold tracking-tighter text-zinc-800 select-none"
      />
    </div>
  );
}

/* ─── About ─── */
function About() {
  return (
    <Section id="about" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <KineticTextReveal text="About Me" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <p className="text-lg text-zinc-400 leading-relaxed">
              I&apos;m a <span className="text-white font-medium">Computer Science undergrad</span> at {personalInfo.education.university}, obsessed with
              building systems that interrogate the ethical boundaries of AI.
            </p>
            <p className="text-lg text-zinc-400 leading-relaxed">
              My published research on <span className="text-violet-400">adversarial robustness testing</span> of ethical AI introduces
              novel frameworks for stress-testing AI moral reasoning. I build everything from{" "}
              <span className="text-white font-medium">zero-knowledge identity wallets</span> to{" "}
              <span className="text-white font-medium">regulatory compliance engines</span>.
            </p>
            <p className="text-lg text-zinc-400 leading-relaxed">
              When not breaking AI models, I&apos;m into philosophy of mind, cinema, rock &amp; roll, and literature.
            </p>

            {/* Animated Signature */}
            <div className="pt-6">
              <Signature
                text="Pratyush Chaudhari"
                color="#8B5CF6"
                fontSize={36}
                duration={2}
                delay={0.5}
                inView={true}
                className="opacity-70"
              />
              <div className="mt-2 w-48 h-px bg-gradient-to-r from-violet-500/50 to-transparent" />
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="glass-card rounded-2xl p-6 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gradient">{s.value}</div>
                  <div className="mt-2 text-sm text-zinc-500 font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                </div>
                <div>
                  <h3 className="font-semibold text-white">{personalInfo.education.university}</h3>
                  <p className="text-sm text-zinc-400">{personalInfo.education.degree}</p>
                  <p className="text-xs text-zinc-500 font-mono">{personalInfo.education.duration}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── Projects (Using Collection Surfer) ─── */
function Projects() {
  const fallbackImages = [
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80"
  ];

  const collectionItems: CollectionItem[] = projects.slice(0, 10).map((p, idx) => ({
    id: idx + 1,
    image: fallbackImages[idx % fallbackImages.length],
    title: p.name.toUpperCase()
  }));

  return (
    <Section id="projects" className="py-20 md:py-32 section-padding overflow-hidden">
      <div className="max-w-6xl mx-auto w-full">
        <KineticTextReveal text="Selected Projects" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        
        <div className="mt-16 w-full">
          <CollectionSurfer items={collectionItems} variant="magnetic" />
        </div>
        
        <div className="mt-10 flex justify-center">
            <a href={`https://github.com/${personalInfo.githubUsername}`} target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300">
              View All 20 Repositories on GitHub &rarr;
            </a>
        </div>
      </div>
    </Section>
  );
}

/* ─── UARTS Startup (Using Scroll Split Card) ─── */
function Startup() {
  const containerRef = useRef<HTMLDivElement>(null);

  const uartsCards = [
    {
      title: "Encode",
      description: "Dilemmas into a 22-dimensional Ethical Consequence Space with domain bounds.",
      bgColor: "#e2e2e2",
      textColor: "#111111"
    },
    {
      title: "Perturb",
      description: "Stress-test via 17 formal adversarial attack functions across 6 constraint types.",
      bgColor: "#8B5CF6",
      textColor: "#ffffff"
    },
    {
      title: "Certify",
      description: "Generate deployment readiness reports across 8 real-world domains.",
      bgColor: "#1c1c1c",
      textColor: "#ffffff"
    }
  ];

  return (
    <Section id="startup" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full">
            Coming Soon
          </span>
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Startup
          </span>
        </div>
        <KineticTextReveal text="ERTS -- Ethical Robustness Testing System"
          className="text-3xl md:text-5xl font-bold tracking-tight text-white" delay={0.2} />
        <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-3xl mb-12">
          A <span className="text-white font-medium">crash-test system for AI morality</span>. ERTS stress-tests whether AI models
          will still make ethical decisions when adversarially attacked. Born from published research, now becoming a product.
        </p>

        <div ref={containerRef} className="w-full relative">
          <ScrollSplitCard
            containerRef={containerRef}
            imageSrc="https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop"
            cards={uartsCards}
          />
        </div>
        
        <div className="mt-12 flex flex-wrap gap-4">
          <a href="https://github.com/47combinator/UARTS" target="_blank" rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300">
            View on GitHub
          </a>
          <a href="https://arxiv.org/abs/2606.13282" target="_blank" rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 font-semibold text-sm transition-all duration-300">
            Read the Paper
          </a>
        </div>
      </div>
    </Section>
  );
}

/* ─── Research ─── */
function Research() {
  return (
    <Section id="research" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <KineticTextReveal text="Research" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />

        <div className="mt-16 space-y-8">
          {research.published.map((p) => (
            <div key={p.title} className="glass-card rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 flex gap-2">
                <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  Published {p.year}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white pr-32">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-500 font-mono">{p.type}</p>
              <ul className="mt-6 space-y-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="text-violet-400 mt-1">&#9656;</span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">{t}</span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href={p.arxiv} target="_blank" rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-violet-400 transition-colors font-mono flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  arXiv
                </a>
                <a href={p.zenodo} target="_blank" rel="noopener noreferrer"
                  className="text-sm text-zinc-400 hover:text-violet-400 transition-colors font-mono flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                  Zenodo
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* In Progress — now 4 papers in a 2x2 grid */}
        <h3 className="mt-16 text-xl font-semibold text-zinc-300 mb-6">Papers in Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {research.inProgress.map((p) => (
            <div key={p.title} className="glass-card rounded-xl p-6">
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full">
                In Progress
              </span>
              <h4 className="mt-3 font-semibold text-white text-sm leading-snug">{p.title}</h4>
              <p className="mt-2 text-xs text-zinc-500 leading-relaxed">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 text-[10px] font-mono rounded bg-zinc-800/80 text-zinc-500">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─── Skills — Monochrome Grid Design ─── */
function Skills() {
  const allGroups = [
    { label: "Languages", items: skills.languages },
    { label: "AI / ML", items: skills.aiml },
    { label: "Frameworks", items: skills.frameworks },
    { label: "Databases", items: skills.databases },
    { label: "Cloud", items: skills.cloud },
    { label: "Research", items: skills.research },
    { label: "Interests", items: skills.interests },
  ];

  return (
    <Section id="skills" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <KineticTextReveal text="Skills & Interests" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        <div className="mt-16 space-y-12">
          {allGroups.map((g) => (
            <div key={g.label}>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400/60 mb-5 flex items-center gap-3">
                <span className="w-6 h-px bg-violet-500/40" />
                {g.label}
              </h3>
              <div className="flex flex-wrap gap-3">
                {g.items.map((item, i) => (
                  <motion.div key={item}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03, duration: 0.4 }}
                    whileHover={{ y: -3, borderColor: "rgba(139, 92, 246, 0.4)" }}
                    className="group relative px-5 py-3 bg-zinc-900/60 border border-zinc-800/60 rounded-lg cursor-default transition-all duration-300 hover:bg-zinc-800/40"
                  >
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                      {item}
                    </span>
                    {/* Subtle bottom glow on hover */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-violet-500 group-hover:w-3/4 transition-all duration-300" />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─── GitHub Activity ─── */
function GithubActivity() {
  return (
    <Section id="github" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-16">
          GitHub Activity
        </h2>
        <div className="glass-card rounded-2xl p-8 overflow-x-auto">
          <GithubCalendar
            username="47combinator"
            variant="city-lights"
            colorSchema="purple"
            shape="rounded"
            glowIntensity={6}
            showTotal={true}
          />
        </div>
      </div>
    </Section>
  );
}

/* ─── Hackathons ─── */
function Hackathons() {
  return (
    <Section id="hackathons" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <KineticTextReveal text="Hackathons & Achievements" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        <div className="mt-16 relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-zinc-700/30 to-transparent" />
          <div className="space-y-6">
            {hackathons.map((h, i) => (
              <motion.div key={h.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative flex items-start gap-6 pl-14"
              >
                <div className="absolute left-4 top-3 w-4 h-4 rounded-full border-2 border-violet-500/50 bg-zinc-900 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                </div>
                <div className="glass-card rounded-xl p-5 flex-1">
                  <div className="flex items-center gap-3">
                    <div>
                      <h4 className="font-semibold text-white text-sm">{h.title}</h4>
                      <p className="text-xs text-zinc-500">{h.level}</p>
                    </div>
                    <span className="ml-auto px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full whitespace-nowrap">
                      {h.achievement}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── Magnet Lines Divider ─── */
function MagnetDivider() {
  return (
    <div className="py-12 md:py-20 flex items-center justify-center overflow-hidden opacity-30">
      <MagnetLines
        rows={5} columns={20}
        containerSize="90vw"
        lineColor="#8B5CF6"
        lineWidth="1px"
        lineHeight="20px"
        baseAngle={90}
        style={{ width: "90vw", height: "200px" }}
      />
    </div>
  );
}

/* ─── Contact Footer ─── */
function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-32 section-padding overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <KineticTextReveal text="Let's Connect" className="text-5xl md:text-7xl font-bold tracking-tight text-white" delay={0.1} />

        <p className="mt-6 text-zinc-400 text-lg max-w-xl mx-auto">
          Whether it&apos;s AI safety research collaboration, a hackathon team, or a wild project idea &mdash; I&apos;m always up for building something meaningful.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={`mailto:${personalInfo.email}`}
            className="px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            {personalInfo.email}
          </a>
          <a href={`https://github.com/${personalInfo.githubUsername}`} target="_blank" rel="noopener noreferrer"
            className="px-8 py-4 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold transition-all duration-300 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            @47combinator
          </a>
        </div>

        <div className="mt-6">
          <a href={`tel:${personalInfo.phone}`} className="text-sm text-zinc-600 hover:text-zinc-400 transition-colors font-mono">
            {personalInfo.phone}
          </a>
        </div>

        {/* Animated Signature */}
        <div className="mt-20 inline-block">
          <Signature
            text="Pratyush Chaudhari"
            color="#8B5CF6"
            fontSize={42}
            duration={2.5}
            delay={0.3}
            inView={true}
            className="opacity-50"
          />
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
          <p className="mt-3 text-xs text-zinc-600 font-mono">Pune, India &middot; {new Date().getFullYear()}</p>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#09090b]">
      <Nav />
      <Hero />
      <VelocityBanner />
      <About />
      <Projects />
      <Startup />
      <MagnetDivider />
      <GithubActivity />
      <Research />
      <Skills />
      <Hackathons />

      {/* Bottom velocity banner */}
      <div className="py-6 md:py-10 overflow-hidden border-y border-zinc-800/50"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        }}>
        <ScrollBasedVelocity
          text="PRATYUSH CHAUDHARI  /  AI SAFETY  /  ETHICAL AI  /  CRYPTOGRAPHY  /  RESEARCH  /  "
          default_velocity={1}
          className="font-mono text-xl md:text-3xl font-bold tracking-tighter text-zinc-800/60 select-none"
        />
      </div>

      <Contact />

      {/* Footer with Signature */}
      <footer className="py-12 text-center border-t border-zinc-800/50">
        <div className="flex justify-center mb-4">
          <Signature
            text="PC"
            color="#8B5CF6"
            fontSize={28}
            duration={1.5}
            delay={0.2}
            inView={true}
            className="opacity-40"
          />
        </div>
        <p className="text-xs text-zinc-600 font-mono">
          Built with Next.js, Tailwind CSS, Framer Motion &amp; Componentry
        </p>
      </footer>
    </main>
  );
}
