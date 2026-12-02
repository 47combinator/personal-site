"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatedGradient } from "@/components/ui/animated-gradient";
import { CursorDrivenParticleTypography } from "@/components/ui/cursor-driven-particle-typography";
import { KineticTextReveal } from "@/components/ui/kinetic-text-reveal";
import { ScrollBasedVelocity } from "@/components/ui/scroll-based-velocity";
import { MagnetLines } from "@/components/ui/magnet-lines";
import { GithubCalendar } from "@/components/ui/github-calendar";
import { Signature } from "@/components/ui/signature";
import { CollectionSurfer, CollectionItem } from "@/components/ui/collection-surfer";
import { ScrollSplitCard } from "@/components/ui/scroll-split-card";
import { MagneticDock, type DockItemData } from "@/components/ui/magnetic-dock";
import {
  personalInfo, companyInfo, patentInfo, writingInfo, projects, research, skills,
  hackathons, velocityScrollWords, stats,
} from "@/lib/data";

// Lazy-load the WebGL component to prevent SSR issues
const HeroGeometric = dynamic(() => import("@/components/ui/hero-geometric"), { ssr: false });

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

/* ─── Stagger Fade-In Wrapper ─── */
function StaggerItem({ children, index = 0, className = "" }: {
  children: React.ReactNode; index?: number; className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── SVG Nav Icons ─── */
const NavIcons = {
  about: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  startup: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  ),
  research: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" />
    </svg>
  ),
  writing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
      <line x1="16" y1="8" x2="2" y2="22" />
      <line x1="17.5" y1="15" x2="9" y2="15" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
};

/* ─── Magnetic Dock Navigation ─── */
function DockNav() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const dockItems: DockItemData[] = [
    { id: "about", label: "About", icon: NavIcons.about, onClick: () => scrollToSection("about") },
    { id: "projects", label: "Projects", icon: NavIcons.projects, onClick: () => scrollToSection("projects") },
    { id: "startup", label: "Bugstex", icon: NavIcons.startup, onClick: () => scrollToSection("startup") },
    { id: "research", label: "Research", icon: NavIcons.research, onClick: () => scrollToSection("research") },
    { id: "writing", label: "Writing", icon: NavIcons.writing, onClick: () => scrollToSection("writing") },
    { id: "github", label: "GitHub", icon: NavIcons.github, onClick: () => window.open(`https://github.com/${personalInfo.githubUsername}`, "_blank") },
    { id: "contact", label: "Contact", icon: NavIcons.mail, onClick: () => scrollToSection("contact") },
  ];

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <MagneticDock
        items={dockItems}
        iconSize={48}
        maxScale={1.6}
        magneticDistance={140}
        showLabels={true}
        position="bottom"
        variant="glass"
      />
    </motion.div>
  );
}

/* ─── Hero ─── */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity: heroOpacity, scale: heroScale }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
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

        <div className="mt-2 text-center">
          <KineticTextReveal
            text="Founder & CEO, Bugstex Technologies  /  AI Safety Researcher  /  Writer"
            className="text-base md:text-xl font-medium text-zinc-200"
            stagger={0.05}
            delay={0.8}
            direction="up"
            distance={16}
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-5 text-sm md:text-base text-zinc-300 font-mono max-w-2xl text-center"
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7 }}
          className="mt-6 flex flex-wrap-balance justify-center gap-2.5"
        >
          <span className="px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-mono text-violet-300">
            {companyInfo.name} &middot; {companyInfo.valuation} Valuation
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-zinc-900/70 border border-zinc-700/70 text-xs font-mono text-zinc-300">
            Backed by {companyInfo.backers.join(" & ")}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-xs font-mono text-amber-300">
            Patent &middot; App. No. {patentInfo.applicationNo}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-9 flex flex-wrap-balance justify-center gap-4"
        >
          <a href="#startup"
            className="px-8 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
            Bugstex Technologies
          </a>
          <a href="#projects"
            className="px-8 py-3 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300">
            View Projects
          </a>
          <a href="#research"
            className="px-8 py-3 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300">
            Research &amp; Patent
          </a>
          <a href="#writing"
            className="px-8 py-3 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300">
            Read Essays
          </a>
          <a href={`https://github.com/${personalInfo.githubUsername}`} target="_blank" rel="noopener noreferrer"
            className="px-8 py-3 rounded-full border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300 flex items-center gap-2">
            <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
        </motion.div>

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
    </motion.section>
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
        <h2>
          <KineticTextReveal text="About Me" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        </h2>
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <StaggerItem index={0}>
              <p className="text-lg text-zinc-400 leading-relaxed">
                I&apos;m the <span className="text-white font-medium">Founder &amp; CEO of Bugstex Technologies</span>, building{" "}
                <span className="text-violet-400 font-medium">Ethica AI</span> — an evaluation, red-teaming, and compliance
                certification platform for foundation models. Backed by{" "}
                <span className="text-white font-medium">Pinnacle Industries</span> and{" "}
                <span className="text-white font-medium">BRACT&apos;s VIT Pune</span>, Bugstex holds a derived valuation of{" "}
                <span className="text-white font-medium">{companyInfo.valuation}</span> with a{" "}
                <span className="text-white font-medium">{companyInfo.equity} founder stake</span>.
              </p>
            </StaggerItem>
            <StaggerItem index={1}>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Alongside pursuing Computer Science at {personalInfo.education.university}, I&apos;m a published AI safety
                researcher and <span className="text-amber-300 font-medium">patent holder (Application No. {patentInfo.applicationNo})</span>.
                Beyond <span className="text-violet-400">adversarial robustness testing</span>, I engineer everything from{" "}
                <span className="text-white font-medium">zero-knowledge identity wallets</span> to{" "}
                <span className="text-white font-medium">regulatory compliance engines</span>.
              </p>
            </StaggerItem>
            <StaggerItem index={2}>
              <p className="text-lg text-zinc-400 leading-relaxed">
                When not building Bugstex or stress-testing AI models, I write{" "}
                <a href="#writing" className="text-violet-400 hover:text-violet-300 underline underline-offset-4 transition-colors">
                  philosophical essays on Substack
                </a>{" "}
                exploring consciousness, human agency, cinema, rock &amp; roll, and literature.
              </p>
            </StaggerItem>

            <StaggerItem index={3}>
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
            </StaggerItem>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <StaggerItem key={s.label} index={i}>
                  <div className="glass-card rounded-2xl p-6 text-center group hover:border-violet-500/30 transition-colors duration-300">
                    <div className="text-3xl md:text-4xl font-bold text-gradient">{s.value}</div>
                    <div className="mt-2 text-sm text-zinc-500 font-medium group-hover:text-zinc-400 transition-colors">{s.label}</div>
                  </div>
                </StaggerItem>
              ))}
            </div>

            <StaggerItem index={4}>
              <div className="glass-card rounded-2xl p-6 hover:border-amber-500/30 transition-colors duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <svg aria-hidden="true" className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-white">Patent Holder</h3>
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-full">
                        {patentInfo.year}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400">Held under {patentInfo.holder}</p>
                    <p className="text-xs text-amber-300/90 font-mono mt-0.5">APPLICATION NO. {patentInfo.applicationNo}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem index={5}>
              <div className="glass-card rounded-2xl p-6 hover:border-violet-500/20 transition-colors duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                    <svg aria-hidden="true" className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white">{personalInfo.education.university}</h3>
                    <p className="text-sm text-zinc-400">{personalInfo.education.degree}</p>
                    <p className="text-xs text-zinc-500 font-mono">{personalInfo.education.duration}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ─── Projects ─── */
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
        <h2>
          <KineticTextReveal text="Selected Projects" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        </h2>
        <div className="mt-16 w-full">
          <CollectionSurfer items={collectionItems} variant="magnetic" />
        </div>
        <div className="mt-10 flex justify-center">
          <motion.a
            href={`https://github.com/${personalInfo.githubUsername}`} target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05, borderColor: "rgba(139,92,246,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full border border-zinc-700 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300"
          >
            View All 20 Repositories on GitHub &rarr;
          </motion.a>
        </div>
      </div>
    </Section>
  );
}

/* ─── Bugstex Technologies (Ethica AI) ─── */
function Startup() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <Section id="startup" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <motion.span whileHover={{ scale: 1.08 }} className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full">
            {companyInfo.role}
          </motion.span>
          <motion.span whileHover={{ scale: 1.08 }} className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            Active Company &middot; {companyInfo.duration}
          </motion.span>
          <motion.span whileHover={{ scale: 1.08 }} className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full">
            {companyInfo.valuation} Derived Valuation
          </motion.span>
        </div>
        <h2>
          <KineticTextReveal
            text={`${companyInfo.name} — ${companyInfo.product}`}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white"
            delay={0.2}
          />
        </h2>
        <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-3xl">
          Born from my published <span className="text-white font-medium">ERTS</span> research and evolved into an AI safety
          and red-teaming company. At <span className="text-white font-medium">{companyInfo.name}</span>, we build{" "}
          <span className="text-violet-400 font-medium">{companyInfo.product}</span> — an evaluation and certification platform
          that stress-tests foundation models across <span className="text-white font-medium">10,000+ real-world adversarial scenarios</span>{" "}
          mapped to EU AI Act, NIST AI RMF, GDPR, and HIPAA.
        </p>

        {/* Founder & Company Highlights Strip */}
        <div className="mt-8 mb-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-6 hover:border-violet-500/30 transition-colors duration-300">
            <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Derived Valuation</p>
            <p className="mt-2 text-3xl font-bold text-gradient">{companyInfo.valuation}</p>
            <p className="mt-1 text-xs text-zinc-400">{companyInfo.name}</p>
          </div>
          <div className="glass-card rounded-2xl p-6 hover:border-violet-500/30 transition-colors duration-300">
            <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Founder Ownership</p>
            <p className="mt-2 text-3xl font-bold text-white">{companyInfo.equity} <span className="text-base font-medium text-violet-400">Stake</span></p>
            <p className="mt-1 text-xs text-zinc-400">Founder &amp; Chief Executive Officer</p>
          </div>
          <div className="glass-card rounded-2xl p-6 hover:border-violet-500/30 transition-colors duration-300">
            <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Backed By</p>
            <p className="mt-2 text-lg font-semibold text-white leading-snug">
              Pinnacle Industries &amp; BRACT&apos;s VIT Pune
            </p>
            <p className="mt-1 text-xs text-zinc-400">Industry &amp; Institutional Backing</p>
          </div>
        </div>

        <div ref={containerRef} className="w-full relative">
          <ScrollSplitCard
            containerRef={containerRef}
            imageSrc="https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop"
            cards={companyInfo.cards}
          />
        </div>

        <div className="mt-8 flex flex-wrap-balance gap-2">
          {companyInfo.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono rounded-full bg-zinc-900/70 border border-zinc-800 text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={companyInfo.website} target="_blank" rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
            Visit bugstex.com &rarr;
          </motion.a>
          <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={companyInfo.paperUrl} target="_blank" rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-300">
            Read ERTS Research Paper
          </motion.a>
        </div>
      </div>
    </Section>
  );
}

/* ─── Research & Patent ─── */
function Research() {
  return (
    <Section id="research" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <h2>
          <KineticTextReveal text="Research & Patent" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        </h2>

        {/* Patent Highlight Card */}
        <div className="mt-16">
          <StaggerItem index={0}>
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden group border-amber-500/20 hover:border-amber-500/40 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap mb-3">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-full">
                      Intellectual Property &middot; {patentInfo.year}
                    </span>
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-violet-300 bg-violet-500/10 border border-violet-500/20 rounded-full">
                      {patentInfo.status}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    Patent Held by {patentInfo.holder}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-400 max-w-2xl leading-relaxed">
                    {patentInfo.summary}
                  </p>
                </div>
                <div className="shrink-0 rounded-xl bg-zinc-900/80 border border-amber-500/25 px-5 py-3.5 text-left md:text-right">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Application Number</p>
                  <p className="mt-1 text-lg md:text-xl font-bold font-mono text-amber-300 tracking-wide">
                    {patentInfo.applicationNo}
                  </p>
                </div>
              </div>
            </div>
          </StaggerItem>
        </div>

        <div className="mt-8 space-y-8">
          {research.published.map((p, i) => (
            <StaggerItem key={p.title} index={i + 1}>
              <div className="glass-card rounded-2xl p-8 relative overflow-hidden group hover:border-violet-500/20 transition-all duration-500">
                {/* Animated glow line on hover */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/0 to-transparent group-hover:via-violet-500/50 transition-all duration-700" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                    Published {p.year}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white pr-32">{p.title}</h3>
                <p className="mt-2 text-sm text-zinc-500 font-mono">{p.type} &middot; Foundation of Bugstex Technologies</p>
                <ul className="mt-6 space-y-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-zinc-400">
                      <span aria-hidden="true" className="text-violet-400 mt-1">&#9656;</span>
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
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    arXiv
                  </a>
                  <a href={p.zenodo} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-zinc-400 hover:text-violet-400 transition-colors font-mono flex items-center gap-1.5">
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                    Zenodo
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </div>

        <h3 className="mt-16 text-xl font-semibold text-zinc-300 mb-6">Papers in Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {research.inProgress.map((p, i) => (
            <StaggerItem key={p.title} index={i}>
              <div className="glass-card rounded-xl p-6 group hover:border-violet-500/20 transition-all duration-300">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full">
                  In Progress
                </span>
                <h4 className="mt-3 font-semibold text-white text-sm leading-snug group-hover:text-violet-300 transition-colors">{p.title}</h4>
                <p className="mt-2 text-xs text-zinc-500 leading-relaxed">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[10px] font-mono rounded bg-zinc-800/80 text-zinc-500">{t}</span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ─── Writing & Philosophy (Substack) ─── */
function Writing() {
  return (
    <Section id="writing" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/25 rounded-full">
            Essays &amp; Philosophy
          </span>
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-300 bg-zinc-800/80 border border-zinc-700/60 rounded-full font-mono">
            Substack &middot; {writingInfo.handle}
          </span>
        </div>

        <h2>
          <KineticTextReveal
            text="Writing & Philosophy"
            className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle"
            delay={0.1}
          />
        </h2>

        <p className="mt-6 text-zinc-300 text-lg leading-relaxed max-w-3xl">
          {writingInfo.intro}
        </p>

        {/* Pull Quote */}
        <StaggerItem index={0} className="mt-10">
          <blockquote className="glass-card rounded-2xl p-8 border-l-2 border-l-violet-500 relative overflow-hidden">
            <p className="text-base md:text-lg italic text-zinc-200 leading-relaxed">
              &ldquo;{writingInfo.quote}&rdquo;
            </p>
            <footer className="mt-4 text-xs font-mono text-violet-400">
              &mdash; Pratyush Chaudhari, {writingInfo.quoteSource}
            </footer>
          </blockquote>
        </StaggerItem>

        {/* Core Themes / Philosophy Pillars */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {writingInfo.pillars.map((pillar, i) => (
            <StaggerItem key={pillar.title} index={i + 1}>
              <div className="glass-card rounded-2xl p-6 h-full hover:border-violet-500/30 transition-colors duration-300">
                <p className="text-[10px] font-mono uppercase tracking-widest text-violet-400 mb-2">
                  Theme 0{i + 1}
                </p>
                <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{pillar.description}</p>
              </div>
            </StaggerItem>
          ))}
        </div>

        {/* Published Essays */}
        <h3 className="mt-14 text-xl font-semibold text-zinc-200 mb-6">Selected Essays on Substack</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {writingInfo.essays.map((essay, i) => (
            <StaggerItem key={essay.title} index={i}>
              <a
                href={essay.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block glass-card rounded-2xl p-6 h-full group hover:border-orange-500/35 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500">
                  <span>{essay.date}</span>
                  <span>{essay.readTime}</span>
                </div>
                <h4 className="mt-3 text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                  {essay.title}
                </h4>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {essay.subtitle}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex flex-wrap gap-1.5">
                    {essay.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-orange-400 group-hover:translate-x-1 transition-transform">
                    Read essay &rarr;
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={writingInfo.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-full bg-[#FF6719] hover:bg-[#ff7935] text-white font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,103,25,0.3)] flex items-center gap-2"
          >
            <svg aria-hidden="true" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
            </svg>
            Read More on Substack &rarr;
          </motion.a>
        </div>
      </div>
    </Section>
  );
}

/* ─── Skills ─── */
function Skills() {
  const allGroups = [
    { label: "Languages", items: skills.languages },
    { label: "AI / ML", items: skills.aiml },
    { label: "Security & Formal", items: skills.security },
    { label: "Frameworks", items: skills.frameworks },
    { label: "Databases", items: skills.databases },
    { label: "Cloud", items: skills.cloud },
    { label: "Research", items: skills.research },
    { label: "Interests", items: skills.interests },
  ];

  return (
    <Section id="skills" className="py-20 md:py-32 section-padding">
      <div className="max-w-6xl mx-auto">
        <h2>
          <KineticTextReveal text="Skills & Interests" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        </h2>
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
        <div className="glass-card rounded-2xl p-8 overflow-x-auto hover:border-violet-500/20 transition-colors duration-300">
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
        <h2>
          <KineticTextReveal text="Hackathons & Achievements" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient-subtle" delay={0.1} />
        </h2>
        <div className="mt-16 relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-zinc-700/30 to-transparent" />
          <ul role="list" className="space-y-6 list-none">
            {hackathons.map((h, i) => (
              <motion.li key={h.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="relative flex items-start gap-6 pl-14"
              >
                <div aria-hidden="true" className="absolute left-4 top-3 w-4 h-4 rounded-full border-2 border-violet-500/50 bg-zinc-900 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                </div>
                <div className="glass-card rounded-xl p-5 flex-1 group hover:border-violet-500/20 transition-colors duration-300">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="min-w-0">
                      <h4 className="font-semibold text-white text-sm">{h.title}</h4>
                      {h.level && <p className="text-xs text-zinc-500">{h.level}</p>}
                    </div>
                    <span className="ml-auto px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full whitespace-nowrap">
                      {h.achievement}
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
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

/* ─── Contact with HeroGeometric Background ─── */
function Contact() {
  return (
    <HeroGeometric
      color1="#0a0015"
      color2="#2d1654"
      speed={0.6}
      className="min-h-[80vh]"
    >
      <section id="contact" className="relative py-20 md:py-32 section-padding overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <KineticTextReveal text="Let's Connect" className="text-5xl md:text-7xl font-bold tracking-tight text-white" delay={0.1} />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 text-zinc-400 text-lg max-w-xl mx-auto"
          >
            Whether it&apos;s enterprise AI safety &amp; compliance with Bugstex Technologies, research collaborations, investor conversations, or an ambitious idea &mdash; let&apos;s build something meaningful.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-10 flex flex-wrap-balance justify-center gap-4"
          >
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={`mailto:${personalInfo.email}`}
              className="px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] flex items-center gap-2">
              <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              {personalInfo.email}
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={companyInfo.website} target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-violet-500/40 hover:border-violet-400 text-violet-200 hover:text-white font-semibold transition-all duration-300 flex items-center gap-2">
              bugstex.com &rarr;
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={writingInfo.profileUrl} target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-orange-500/40 hover:border-orange-400 text-orange-200 hover:text-white font-semibold transition-all duration-300 flex items-center gap-2">
              <svg aria-hidden="true" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
              </svg>
              Substack
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={`https://github.com/${personalInfo.githubUsername}`} target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-zinc-700 hover:border-violet-500/50 text-zinc-300 hover:text-white font-semibold transition-all duration-300 flex items-center gap-2">
              <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              @47combinator
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6"
          >
            <a href={`tel:${personalInfo.phone}`} className="text-sm text-zinc-600 hover:text-zinc-400 transition-colors font-mono">
              {personalInfo.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-20 inline-block"
          >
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
          </motion.div>
        </div>
      </section>
    </HeroGeometric>
  );
}

/* ─── Descartes "Am I AI?" Modal Trigger ─── */
function AmIAiCheck() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        dialog.close();
      }
    };

    dialog.addEventListener("click", handleClick);
    return () => dialog.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-700/70 hover:border-violet-500/50 text-zinc-200 hover:text-white text-xs font-mono tracking-wide transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_0_25px_rgba(139,92,246,0.2)]"
      >
        <Image
          src="/descartes-not-ai.jpg"
          alt=""
          width={24}
          height={24}
          className="w-6 h-6 rounded-full object-cover object-bottom border border-zinc-600 group-hover:scale-110 transition-transform duration-300"
        />
        <span>Am I AI?</span>
      </button>

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="descartes-dialog-title"
        className="m-auto max-w-md w-[calc(100%-2rem)] rounded-3xl bg-zinc-950 border border-zinc-800 p-6 text-white shadow-[0_0_60px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <h1 id="descartes-dialog-title" className="text-sm font-mono uppercase tracking-widest text-violet-400">
            Philosophical Verification
          </h1>
          <form method="dialog">
            <button
              type="submit"
              {...({ autofocus: "" } as Record<string, string>)}
              aria-label="Close modal"
              className="px-3 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </form>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-white">
          <Image
            src="/descartes-not-ai.jpg"
            alt="René Descartes portrait with the caption: I think, therefore I'm not AI"
            width={736}
            height={726}
            className="w-full h-auto block"
          />
        </div>

        <p className="mt-4 text-xs text-zinc-400 font-mono text-center">
          100% carbon-based curiosity &middot; Click outside or press Esc to close
        </p>
      </dialog>
    </>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#09090b]">
      <DockNav />
      <Hero />

      {/* Middle Sections with 5K Godrays Background (excludes Hero title screen & Contact shader) */}
      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="sticky top-0 h-screen w-full -mb-[100vh] pointer-events-none z-0 overflow-hidden"
        >
          <Image
            src="/godrays-01.jpg"
            alt=""
            fill
            unoptimized
            priority
            sizes="100vw"
            className="object-cover object-left-top md:object-center opacity-95 select-none"
          />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#09090b] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090b] to-transparent" />
        </div>

        <div className="relative z-10">
          <VelocityBanner />
          <About />
          <Projects />
          <Startup />
          <MagnetDivider />
          <GithubActivity />
          <Research />
          <Writing />
          <Skills />
          <Hackathons />

          {/* Bottom velocity banner */}
          <div
            className="py-6 md:py-10 overflow-hidden border-y border-zinc-800/50"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
            }}
          >
            <ScrollBasedVelocity
              text="PRATYUSH CHAUDHARI  /  FOUNDER & CEO, BUGSTEX  /  ETHICA AI  /  WRITER  /  PATENT 2026/10909  /  "
              default_velocity={1}
              className="font-mono text-xl md:text-3xl font-bold tracking-tighter text-zinc-800/60 select-none"
            />
          </div>
        </div>
      </div>

      <Contact />

      {/* Footer with 5K Godrays Background, Descartes "Am I AI?" Button & Signature */}
      <footer className="relative overflow-hidden py-16 text-center border-t border-zinc-800/50">
        <Image
          src="/godrays-01.jpg"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          aria-hidden="true"
          className="object-cover object-center opacity-70 pointer-events-none select-none"
        />
        <div className="relative z-10 flex flex-col items-center gap-6 px-6">
          <AmIAiCheck />
          <div className="flex justify-center">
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
          <p className="text-xs text-zinc-500 font-mono">
            Built with Next.js, Tailwind CSS, Framer Motion &amp; Componentry
          </p>
        </div>
      </footer>

      {/* Bottom spacer for dock */}
      <div className="h-24" />
    </main>
  );
}
