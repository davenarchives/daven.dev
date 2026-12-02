"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Plus, Rocket, Search, Terminal, X } from "lucide-react";

interface FeaturedProject {
  title: string;
  desc: string;
  icon: string;
  cover: string;
  noIconContainer?: boolean;
  link: string;
  stack: string[];
}

interface ArchiveProject {
  title: string;
  category: string;
  desc: string;
  year: string;
  icon: string;
  needsIconContainer?: boolean;
  cover: string;
  link: string;
  github?: string;
  stack: string[];
}

const TECH_STYLES: Record<
  string,
  { pill: string; slug?: string; color?: string; fallback?: "cli" | "rocket" | "search" }
> = {
  React: { pill: "bg-sky-100/90 text-sky-900", slug: "react", color: "0284c7" },
  "React Native": { pill: "bg-sky-100/90 text-sky-900", slug: "react", color: "0284c7" },
  Expo: { pill: "bg-zinc-200/80 text-zinc-900", slug: "expo", color: "18181b" },
  TypeScript: { pill: "bg-blue-100/90 text-blue-900", slug: "typescript", color: "3178C6" },
  Tauri: { pill: "bg-amber-100/90 text-amber-900", slug: "tauri", color: "d97706" },
  Capacitor: { pill: "bg-sky-100/90 text-sky-900", slug: "capacitor", color: "119EFF" },
  Tailwind: { pill: "bg-cyan-100/90 text-cyan-900", slug: "tailwindcss", color: "06B6D4" },
  Figma: { pill: "bg-rose-100/90 text-rose-900", slug: "figma", color: "F24E1E" },
  SvelteKit: { pill: "bg-orange-100/90 text-orange-900", slug: "svelte", color: "FF3E00" },
  Vercel: { pill: "bg-zinc-200/80 text-zinc-900", slug: "vercel", color: "18181b" },
  "Next.js": { pill: "bg-zinc-200/80 text-zinc-900", slug: "nextdotjs", color: "18181b" },
  "Node.js": { pill: "bg-emerald-100/90 text-emerald-900", slug: "nodedotjs", color: "339939" },
  CLI: { pill: "bg-amber-100/90 text-amber-900", fallback: "cli" },
  Firebase: { pill: "bg-amber-100/90 text-amber-900", slug: "firebase", color: "DD2C00" },
  Astro: { pill: "bg-orange-100/90 text-orange-900", slug: "astro", color: "FF5D01" },
  TinaCMS: { pill: "bg-violet-100/90 text-violet-900", fallback: "rocket" },
  "trace.moe API": { pill: "bg-violet-100/90 text-violet-900", fallback: "search" },
  JavaScript: { pill: "bg-yellow-100/90 text-yellow-900", slug: "javascript", color: "CA8A04" },
  "HTML5 Canvas": { pill: "bg-orange-100/90 text-orange-900", slug: "html5", color: "E34F26" },
  CSS: { pill: "bg-violet-100/90 text-violet-900", slug: "css", color: "663399" },
};

function TechPill({ name }: { name: string }) {
  const style = TECH_STYLES[name] ?? {
    pill: "bg-zinc-200/80 text-zinc-900",
    fallback: "cli" as const,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-sans font-medium ${style.pill}`}
    >
      {style.slug ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${style.slug}/${style.color}`}
          alt=""
          aria-hidden="true"
          className="w-3.5 h-3.5 shrink-0"
        />
      ) : style.fallback === "rocket" ? (
        <Rocket className="w-3 h-3 shrink-0 text-violet-600" />
      ) : style.fallback === "search" ? (
        <Search className="w-3 h-3 shrink-0 text-violet-600" />
      ) : (
        <Terminal className="w-3 h-3 shrink-0 text-amber-600" />
      )}
      <span>{name}</span>
    </span>
  );
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: "Yorumi",
    desc: "All-in-one anime, manga & light novel app with offline downloads across desktop and mobile.",
    icon: "/assets/projects/yorumi-app-icon.png",
    cover: "/assets/projects/yorumi-bg-v3.jpg",
    noIconContainer: true,
    link: "https://yorumi.cloud",
    stack: ["React", "TypeScript", "Tauri", "Capacitor"],
  },
  {
    title: "SerbiSure",
    desc: "Connects homeowners and kasambahay through verified profiles, booking tools, and in-app messaging.",
    icon: "/assets/projects/serbisure-icon.png",
    cover: "/assets/projects/serbisure-bg.jpg",
    link: "https://serbisure.vercel.app",
    stack: ["React", "TypeScript", "Tailwind", "Figma"],
  },
  {
    title: "Between Lines",
    desc: "Write heartfelt letters on textured notebook stationery paired with music in a sealed digital envelope.",
    icon: "/assets/projects/betweenlines-icon.png",
    cover: "/assets/projects/betweenlines-bg-v2.jpg",
    link: "https://betweenlines.vercel.app",
    stack: ["SvelteKit", "TypeScript", "Tailwind", "Vercel"],
  },
];

const MORE_PROJECTS: ArchiveProject[] = [
  {
    title: "UniGuide",
    category: "Google DevFest · AI student companion",
    desc: "Built as a Google DevFest hackathon entry — an offline-first AI school companion with study tools, schedules, and on-device assistance for students.",
    year: "2026",
    icon: "/assets/projects/uniguide-icon.jpg",
    cover: "/assets/projects/uniguide-bg-v2.jpg",
    link: "https://tryuniguide.vercel.app",
    github: "https://github.com/TeamOnlyPrompts/UniGuide-Mobile",
    stack: ["React Native", "Expo", "TypeScript", "Firebase"],
  },
  {
    title: "Yorumi CLI",
    category: "CLI · Terminal anime streamer",
    desc: "Watch anime directly from your terminal with fast search, episode selection, and instant playback.",
    year: "2026",
    icon: "/assets/projects/yorumicli-icon.png",
    cover: "/assets/projects/yorumicli-bg.png",
    link: "https://yorumi-cli.vercel.app",
    github: "https://github.com/davenarchives/yorumi-cli",
    stack: ["Node.js", "TypeScript", "CLI"],
  },
  {
    title: "AnonyWall",
    category: "Full-stack · Anonymous student board",
    desc: "A minimalist freedom wall where students share unsaid thoughts across topic boards with embedded music.",
    year: "2025",
    icon: "/assets/projects/anonywall-icon-colored.png",
    needsIconContainer: true,
    cover: "/assets/projects/anonywall-bg-v2.png",
    link: "https://anonywall-ph.vercel.app",
    stack: ["Next.js", "TypeScript", "Tailwind", "Firebase"],
  },
  {
    title: "SITE Website",
    category: "Astro · Official IT student portal",
    desc: "Official web platform and news hub for the USTP SITE student body powered by Astro and TinaCMS.",
    year: "2025",
    icon: "/assets/projects/sitewebsite-icon-colored.png",
    needsIconContainer: true,
    cover: "/assets/projects/sitewebsite-bg.png",
    link: "https://siteustp.vercel.app",
    stack: ["Astro", "TinaCMS", "Tailwind"],
  },
  {
    title: "AniSauce",
    category: "Web app · Reverse anime search",
    desc: "Upload any screenshot to identify the exact anime title, episode, and timestamp using the trace.moe API.",
    year: "2025",
    icon: "/assets/projects/anisauce-icon.png",
    cover: "/assets/projects/anisauce-bg.png",
    link: "https://anisauce.vercel.app",
    github: "https://github.com/davenarchives/anisauce",
    stack: ["React", "TypeScript", "trace.moe API"],
  },
  {
    title: "HappyBird",
    category: "Web game · Arcade clone",
    desc: "A lightweight browser-based Flappy Bird clone built for quick arcade fun with smooth canvas physics.",
    year: "2025",
    icon: "/assets/projects/happybird-icon.png",
    cover: "/assets/projects/happybird-bg.png",
    link: "https://happybird.vercel.app",
    github: "https://github.com/davenarchives/happy-bird",
    stack: ["JavaScript", "HTML5 Canvas", "CSS"],
  },
];

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getDeckStep() {
  if (window.innerWidth < 640) return 185;
  if (window.innerWidth < 1024) return 260;
  return 322;
}

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const deckStep = useSyncExternalStore(subscribeResize, getDeckStep, () => 322);
  const swipeStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const totalFeatured = FEATURED_PROJECTS.length;

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > totalFeatured / 2) diff -= totalFeatured;
    if (diff < -totalFeatured / 2) diff += totalFeatured;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const deltaX = e.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (deltaX < -40) {
      didSwipe.current = true;
      setActiveIndex((prev) => (prev + 1) % totalFeatured);
    } else if (deltaX > 40) {
      didSwipe.current = true;
      setActiveIndex((prev) => (prev - 1 + totalFeatured) % totalFeatured);
    }
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto px-2 sm:px-4 lg:px-0">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-[28px] md:text-[36px] font-bold tracking-tight mb-10 sm:mb-12 text-center leading-tight text-zinc-900 dark:text-white"
      >
        Projects
      </motion.h2>

      {/* Top 3 Highlight Deck (Responsive 3D Fan across Mobile, Tablet & Desktop) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStartX.current = null;
        }}
        className="flex relative items-center justify-center h-[410px] sm:h-[440px] lg:h-[455px] w-full mb-4 sm:mb-8 touch-pan-y select-none"
        style={{ perspective: "1200px" }}
      >
        {FEATURED_PROJECTS.map((project, index) => {
          const offset = getRelativeOffset(index);
          const isCenter = offset === 0;

          return (
            <motion.div
              key={project.title}
              onClick={() => {
                if (didSwipe.current) {
                  didSwipe.current = false;
                  return;
                }
                if (!isCenter) setActiveIndex(index);
              }}
              animate={{
                x: offset * deckStep,
                scale: isCenter ? 1 : 0.88,
                rotateY: offset * -16,
                zIndex: isCenter ? 30 : 20,
                opacity: isCenter ? 1 : 0.88,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className={`absolute flex flex-col items-center ${
                isCenter
                  ? "cursor-default"
                  : "cursor-pointer hover:opacity-100"
              }`}
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <div className="w-[260px] sm:w-[290px] lg:w-[315px] min-h-[370px] sm:min-h-[395px] lg:min-h-[410px] rounded-3xl overflow-hidden flex flex-col justify-between bg-white dark:bg-[#17171c] border border-black/8 dark:border-white/[0.09] shadow-xl shadow-black/5 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.65)] transition-shadow select-none">
                <div>
                  {/* Full-bleed Preview Image */}
                  <div className="relative w-full aspect-[1920/1024] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                    <Image
                      src={project.cover}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 260px, (max-width: 1024px) 290px, 315px"
                      className="object-cover"
                      draggable={false}
                    />
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 pb-0">
                    {/* App Icon + Name + Visit Button */}
                    <div className="flex items-center justify-between gap-2.5 mb-2.5 sm:mb-3">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        {project.noIconContainer ? (
                          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shrink-0">
                            <Image
                              src={project.icon}
                              alt={`${project.title} icon`}
                              fill
                              sizes="40px"
                              className="object-cover"
                              draggable={false}
                            />
                          </div>
                        ) : (
                          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-zinc-100 dark:bg-white overflow-hidden p-1.5 shrink-0">
                            <div className="relative w-full h-full rounded-lg overflow-hidden">
                              <Image
                                src={project.icon}
                                alt={`${project.title} icon`}
                                fill
                                sizes="40px"
                                className="object-contain"
                                draggable={false}
                              />
                            </div>
                          </div>
                        )}
                        <h3 className="font-mono text-[17px] sm:text-[19px] font-bold tracking-tight text-zinc-900 dark:text-white leading-tight truncate">
                          {project.title}
                        </h3>
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title}`}
                        title="Visit live"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 dark:bg-white/10 dark:hover:bg-white/20 dark:text-zinc-100 transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Description */}
                    <p className="font-sans text-[13px] sm:text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.desc}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 p-4 sm:p-5 pt-3.5 sm:pt-4">
                  {project.stack.map((tech) => (
                    <TechPill key={tech} name={tech} />
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Subtle Deck Dots for Mobile/Tablet */}
      <div className="flex lg:hidden justify-center gap-2 mb-8">
        {FEATURED_PROJECTS.map((project, i) => (
          <button
            key={project.title}
            type="button"
            aria-label={`Show ${project.title}`}
            onClick={() => setActiveIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === activeIndex
                ? "w-6 bg-zinc-900 dark:bg-white"
                : "w-2 bg-zinc-300 dark:bg-zinc-600"
            }`}
          />
        ))}
      </div>

      {/* Expandable Archive List Below */}
      <div className="max-w-[960px] mx-auto mt-10 sm:mt-16 border-t border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
        {MORE_PROJECTS.map((project) => {
          const isOpen = expandedRow === project.title;

          return (
            <div key={project.title} className="py-5 sm:py-6">
              <button
                type="button"
                onClick={() => setExpandedRow(isOpen ? null : project.title)}
                className="w-full flex items-center gap-4 sm:gap-5 text-left group cursor-pointer"
              >
                {project.needsIconContainer ? (
                  <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-white p-1.5 shadow-xs shrink-0">
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                      <Image
                        src={project.icon}
                        alt={`${project.title} icon`}
                        fill
                        sizes="48px"
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={project.icon}
                      alt={`${project.title} icon`}
                      fill
                      sizes="48px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <h3 className="font-mono text-[18px] sm:text-[21px] font-bold tracking-tight text-zinc-900 dark:text-white truncate">
                    {project.title}
                  </h3>
                  <p className="font-sans text-[13px] sm:text-[14px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                    {project.category}
                  </p>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                  <span className="hidden sm:inline font-mono text-[13px] text-zinc-500 dark:text-zinc-400">
                    {project.year}
                  </span>
                  <span
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors ${isOpen
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                        : "bg-zinc-200/80 dark:bg-white/10 text-zinc-700 dark:text-zinc-200 group-hover:bg-zinc-300/80 dark:group-hover:bg-white/20"
                      }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 grid grid-cols-1 md:grid-cols-[minmax(0,380px)_1fr] gap-6 md:gap-8 items-center">
                      {/* Large Cover Preview */}
                      <div className="relative w-full aspect-[1920/1024] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 dark:ring-1 dark:ring-white/10 shadow-sm">
                        <Image
                          src={project.cover}
                          alt={`${project.title} preview`}
                          fill
                          sizes="(max-width: 768px) 100vw, 420px"
                          className="object-cover"
                        />
                      </div>

                      {/* Right Details Column */}
                      <div className="flex flex-col gap-5">
                        <p className="font-sans text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {project.desc}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <TechPill key={tech} name={tech} />
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-semibold bg-[#A7F3D0] text-emerald-950 hover:bg-[#86efac] transition-colors"
                          >
                            Visit live
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-medium bg-zinc-200/80 text-zinc-800 hover:bg-zinc-300/80 dark:bg-white/10 dark:text-zinc-200 dark:hover:bg-white/15 transition-colors"
                            >
                              Source code
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
