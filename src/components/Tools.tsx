"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";

interface IconItem {
  name: string;
  label: string;
  color: string;
}

type ToolCategory =
  | {
      title: string;
      shortLabel: string;
      activeTabClass: string;
      desc: string;
      type: "icons";
      items: IconItem[];
    }
  | {
      title: string;
      shortLabel: string;
      activeTabClass: string;
      desc: string;
      type: "tags";
      items: string[];
    };

const emptySubscribe = () => () => {};

const managementTones = [
  "bg-sky-100/90 text-sky-900",
  "bg-violet-100/90 text-violet-900",
  "bg-emerald-100/90 text-emerald-900",
];

export function Tools() {
  const { theme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [activeCategory, setActiveCategory] = useState(0);

  const isDarkMode = !mounted || theme === "dark";

  const categories: ToolCategory[] = [
    {
      title: "Frontend & Design",
      shortLabel: "Frontend",
      activeTabClass: "bg-[#91BEE6] text-zinc-900",
      desc: "I enjoy building clean and interactive user interfaces. My main goal is always to create fast websites with solid user experiences.",
      type: "icons",
      items: [
        { name: "react", label: "React", color: "61DAFB" },
        { name: "nextdotjs", label: "Next.js", color: isDarkMode ? "ffffff" : "000000" },
        { name: "svelte", label: "Svelte", color: "FF3E00" },
        { name: "typescript", label: "TypeScript", color: "3178C6" },
        { name: "astro", label: "Astro", color: "FF5D01" },
        { name: "html5", label: "HTML5", color: "E34F26" },
        { name: "tailwindcss", label: "Tailwind", color: "06B6D4" },
        { name: "figma", label: "Figma", color: "F24E1E" },
      ],
    },
    {
      title: "Backend",
      shortLabel: "Backend",
      activeTabClass: "bg-[#C4B5FD] text-zinc-900",
      desc: "I love problem-solving and handling data behind the scenes. I strive to build efficient, reliable, and secure backend systems.",
      type: "icons",
      items: [
        { name: "nodedotjs", label: "Node.js", color: "339939" },
        { name: "express", label: "Express", color: isDarkMode ? "ffffff" : "000000" },
        { name: "mongodb", label: "MongoDB", color: "47A248" },
        { name: "firebase", label: "Firebase", color: "FFCA28" },
        { name: "redis", label: "Redis", color: "DC382D" },
        { name: "graphql", label: "GraphQL", color: "E10098" },
        { name: "convex", label: "Convex", color: isDarkMode ? "ffffff" : "000000" },
        { name: "puppeteer", label: "Puppeteer", color: "40B5A4" },
      ],
    },
    {
      title: "Cloud & DevOps",
      shortLabel: "Cloud",
      activeTabClass: "bg-[#A7F3D0] text-zinc-900",
      desc: "I manage development workflows and version control, using modern tooling to ensure smooth and reliable deployments.",
      type: "icons",
      items: [
        { name: "github", label: "GitHub", color: isDarkMode ? "ffffff" : "181717" },
        { name: "git", label: "Git", color: "F05032" },
        { name: "vercel", label: "Vercel", color: isDarkMode ? "ffffff" : "000000" },
        { name: "docker", label: "Docker", color: "2496ED" },
        { name: "postman", label: "Postman", color: "FF6C37" },
      ],
    },
    {
      title: "Management",
      shortLabel: "Management",
      activeTabClass: "bg-[#FDE68A] text-zinc-900",
      desc: "I primarily utilize these management frameworks and tools to successfully lead and coordinate academic projects, ensuring my team stays organized and delivers on time.",
      type: "tags",
      items: ["Agile", "Scrum", "Jira"],
    },
  ];

  const activeCat = categories[activeCategory];

  return (
    <div className="w-full overflow-visible">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-[28px] md:text-[36px] font-bold tracking-tight mb-10 sm:mb-12 text-center leading-tight text-zinc-900 dark:text-white"
      >
        Tools
      </motion.h2>

      {/* Mobile View: Category Tabs + Labeled Icon Pills */}
      <div className="sm:hidden">
        <div className="flex flex-wrap justify-center gap-1.5 mb-5" role="tablist" aria-label="Tool categories">
          {categories.map((cat, index) => {
            const isActive = index === activeCategory;
            return (
              <button
                key={cat.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(index)}
                className={`px-3 py-1.5 rounded-full font-mono text-[12px] transition-colors cursor-pointer ${
                  isActive
                    ? `${cat.activeTabClass} font-semibold shadow-xs`
                    : "bg-zinc-100/90 dark:bg-[#17171c] text-zinc-600 dark:text-zinc-400 border border-black/5 dark:border-white/[0.08] hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 rounded-2xl bg-zinc-100/80 dark:bg-[#17171c]/90 border border-black/5 dark:border-white/[0.09] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md flex flex-col"
          >
            <h3 className="font-mono text-[19px] font-bold tracking-tight mb-3 text-zinc-900 dark:text-white">
              {activeCat.title}
            </h3>

            <p className="font-sans text-zinc-600 dark:text-zinc-300 text-[14.5px] leading-relaxed mb-5">
              {activeCat.desc}
            </p>

            {activeCat.type === "icons" ? (
              <div className="flex flex-wrap gap-2">
                {activeCat.items.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.09] text-[13px] font-sans font-medium text-zinc-800 dark:text-zinc-100"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://cdn.simpleicons.org/${item.name}/${item.color}`}
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                    />
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {activeCat.items.map((tag, i) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-full text-[13px] font-medium ${managementTones[i % managementTones.length]}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop View: Staggered 2x2 Grid */}
      <div className="hidden sm:grid sm:grid-cols-2 gap-5 lg:gap-8 max-w-[1024px] mx-auto items-start">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`p-5 sm:p-6 md:p-8 rounded-2xl bg-zinc-100/80 dark:bg-[#17171c]/90 border border-black/5 dark:border-white/[0.09] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_32px_rgba(0,0,0,0.45)] dark:hover:border-white/15 backdrop-blur-md flex flex-col transition-colors ${index % 2 !== 0 ? "sm:mt-6" : ""}`}
          >
            <h3 className="font-mono text-[20px] font-bold tracking-tight mb-3 text-zinc-900 dark:text-white">
              {cat.title}
            </h3>
            <p className="font-sans text-zinc-600 dark:text-zinc-300 text-[15px] leading-relaxed mb-6">
              {cat.desc}
            </p>

            {cat.type === "icons" ? (
              <div className="flex flex-wrap gap-5 mt-auto">
                {cat.items.map((item) => (
                  <div key={item.name} className="relative group/icon cursor-pointer flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://cdn.simpleicons.org/${item.name}/${item.color}`}
                      alt={item.label}
                      className="relative w-6 h-6 md:w-7 md:h-7 transition-transform duration-300 group-hover/icon:scale-110 z-10"
                    />

                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-[#a78bfa] text-white text-[12px] font-mono font-bold rounded-lg opacity-0 group-hover/icon:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-20 translate-y-2 group-hover/icon:translate-y-0 shadow-lg">
                      {item.label}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-[#a78bfa]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5 mt-auto">
                {cat.items.map((tag, i) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-full text-[13px] font-medium ${managementTones[i % managementTones.length]}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
