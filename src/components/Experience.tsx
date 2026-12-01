"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { BookOpen, ChevronLeft, ChevronRight, Globe, Layers, LayoutGrid, MapPin, MessageSquare, Terminal, Trophy } from "lucide-react";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

const EXP_PILL_TONES = {
  amber: {
    pill: "bg-amber-100/90 text-amber-900 hover:bg-amber-200/80",
    icon: "text-amber-600",
  },
  sky: {
    pill: "bg-sky-100/90 text-sky-900 hover:bg-sky-200/80",
    icon: "text-sky-600",
  },
  violet: {
    pill: "bg-violet-100/90 text-violet-900 hover:bg-violet-200/80",
    icon: "text-violet-600",
  },
  mint: {
    pill: "bg-emerald-100/90 text-emerald-900 hover:bg-emerald-200/80",
    icon: "text-emerald-600",
  },
} as const;

function ExpPill({
  href,
  tone,
  icon,
  children,
}: {
  href: string;
  tone: keyof typeof EXP_PILL_TONES;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const styles = EXP_PILL_TONES[tone];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 px-2.5 py-[2px] rounded-full text-[14px] lg:text-[15px] font-medium leading-snug align-baseline whitespace-nowrap transition-colors ${styles.pill}`}
    >
      <span className={`flex items-center ${styles.icon}`}>{icon}</span>
      <span>{children}</span>
    </a>
  );
}

const experiences = [
  {
    id: "hackathons",
    year: "2026",
    title: "Hackathon",
    roles: [
      {
        subtitle: (
          <>
            Mini Hackathon Winner at{" "}
            <ExpPill
              href="https://www.linkedin.com/posts/daven-austhine-sumagang-368817339_aws-kiro-hackathon-ugcPost-7517402760066109440-92Qc/"
              tone="amber"
              icon={<Trophy className="w-3.5 h-3.5" />}
            >
              AWS: Building Beyond Vibe Coding
            </ExpPill>
          </>
        ),
        bullet: "Won the mini hackathon at DICT Cagayan de Oro using Kiro IDE's spec-driven workflow to ship a working prototype under the \"Everyday Problems, Practical Solutions\" theme."
      },
      {
        subtitle: (
          <>
            Co-built{" "}
            <ExpPill
              href="https://routacagayan.vercel.app"
              tone="amber"
              icon={<MapPin className="w-3.5 h-3.5" />}
            >
              RoutaCagayan
            </ExpPill>
          </>
        ),
        bullet: "Built a mobile-first commuter web app in under 2 hours to help Cagayan de Oro commuters find the right jeepney route, boarding points, and directions."
      }
    ],
    card: {
      color: "bg-[#FDE68A]", // Pastel amber
      items: [
        {
          desc: "Won the AWS Beyond Vibe Coding Mini Hackathon",
          image: "/assets/experience/aws-kiro-win.jpg",
          url: "dict-cdo · aws-kiro",
          imagePosition: "object-center"
        },
        {
          desc: "Built RoutaCagayan commuter map in 2 hours",
          image: "/assets/experience/routacagayan-demo.jpg",
          url: "routacagayan.vercel.app",
          imagePosition: "object-center"
        },
        {
          desc: "Prototyping spec-driven flows in Kiro IDE",
          image: "/assets/experience/aws-kiro-coding.jpg",
          url: "aws-student-builder-cdo",
          imagePosition: "object-center"
        }
      ]
    }
  },
  {
    id: "academic",
    year: "2025-Present",
    title: "Academic",
    roles: [
      {
        subtitle: (
          <>
            UI/UX & Frontend Lead for{" "}
            <ExpPill
              href="https://anonywall-ph.vercel.app"
              tone="sky"
              icon={<MessageSquare className="w-3.5 h-3.5" />}
            >
              Anonywall
            </ExpPill>
          </>
        ),
        bullet: "Engineered a minimalist, secure interface using modern web frameworks to provide a safe space for student expression."
      },
      {
        subtitle: (
          <>
            UI/UX & Frontend Lead for{" "}
            <ExpPill
              href="https://www.figma.com/design/sEKkWrxy95dqjIMffPbYnq/SERBISURE-MOBILE?node-id=0-1&t=Ah4jNUSDAcPVA7kT-1"
              tone="sky"
              icon={<Layers className="w-3.5 h-3.5" />}
            >
              SerbiSure
            </ExpPill>{" "}
            (CAPSTONE)
          </>
        ),
        bullet: "Prototyped a high-fidelity frontend architecture in Figma to optimize user onboarding for the recruitment platform."
      }
    ],
    card: {
      color: "bg-[#91BEE6]", // Pastel blue like reference
      items: [
        {
          desc: "Post your unsaid thoughts embedded with music",
          image: "/assets/experience/anonywall-1.png",
          url: "anonywall-ph.vercel.app"
        },
        {
          desc: "Discover specialized boards for any topic",
          image: "/assets/experience/anonywall-2.png",
          url: "anonywall-ph.vercel.app/boards"
        },
        {
          desc: "Prototyped onboarding for recruitment platform",
          image: "/assets/experience/serbisure.png",
          url: "figma.com/serbisure"
        }
      ]
    }
  },
  {
    id: "progvar",
    year: "2025-Present",
    title: "Programmer’s Varsity (ProgVar) Frontend Dev @ SITE",
    roles: [
      {
        subtitle: (
          <>
            <ExpPill
              href="https://siteustp.vercel.app"
              tone="violet"
              icon={<Globe className="w-3.5 h-3.5" />}
            >
              SITE Website
            </ExpPill>{" "}
            Project Head
          </>
        ),
        bullet: "Designed and developed the official web platform using Astro and TinaCMS to deliver an easily maintainable, lightweight portal for the IT student body."
      },
      {
        subtitle: (
          <>
            Served as part of the event committee for{" "}
            <ExpPill
              href="https://www.facebook.com/share/p/18rtnCBKq7/"
              tone="violet"
              icon={<Terminal className="w-3.5 h-3.5" />}
            >
              HACK-IT-ON 2026
            </ExpPill>
          </>
        ),
        bullet: "Coordinated technical logistics and layouts under the \"CyberCity\" theme to execute a seamless multi-day hackathon."
      }
    ],
    card: {
      color: "bg-[#C4B5FD]", // Pastel purple
      items: [
        {
          desc: "Leading the development of the official IT portal",
          image: "/assets/experience/site-hero.png",
          url: "siteustp.vercel.app"
        },
        {
          desc: "Building dynamic news and announcement hubs",
          image: "/assets/experience/site-news.png",
          url: "siteustp.vercel.app/news"
        },
        {
          desc: "Coordinating the HACK-IT-ON 2026 tech event",
          image: "/assets/experience/site-hackathon.png",
          url: "hack-it-on-2026",
          hotspots: [
            { name: "James", left: "19%", top: "35%", color: "bg-[#FFB3BA]", border: "border-t-[#FFB3BA]" },
            { name: "Me", left: "29%", top: "32%", color: "bg-[#BAE1FF]", border: "border-t-[#BAE1FF]" },
            { name: "Gerald", left: "40%", top: "34%", color: "bg-[#BAFFC9]", border: "border-t-[#BAFFC9]" },
            { name: "Krylle", left: "47%", top: "42%", color: "bg-[#FFDFBA]", border: "border-t-[#FFDFBA]" },
            { name: "Xan", left: "53%", top: "40%", color: "bg-[#E6B3FF]", border: "border-t-[#E6B3FF]" },
            { name: "Rhoi", left: "61%", top: "36%", color: "bg-[#A7F3D0]", border: "border-t-[#A7F3D0]" },
            { name: "Boyles", left: "68%", top: "35%", color: "bg-[#FDE047]", border: "border-t-[#FDE047]" },
            { name: "Lemar", left: "77%", top: "37%", color: "bg-[#FFC6FF]", border: "border-t-[#FFC6FF]" }
          ]
        }
      ]
    }
  },
  {
    id: "freelance",
    year: "2025",
    title: "Freelance (UI/UX & Frontend Design)",
    roles: [
      {
        subtitle: (
          <>
            UI/UX Designer for{" "}
            <ExpPill
              href="https://www.figma.com/design/OBjPk2uhfaCAXh0T4X2bE5/Barangay-Connect?node-id=0-1&t=jB9cJKsWJtxRfdp6-1"
              tone="mint"
              icon={<LayoutGrid className="w-3.5 h-3.5" />}
            >
              Barangay Connect
            </ExpPill>
          </>
        ),
        bullet: "Designed a commissioned UI/UX prototype for Barangay Connect, a barangay management system in Figma."
      },
      {
        subtitle: (
          <>
            Frontend UI Developer for{" "}
            <ExpPill
              href="https://www.figma.com/design/71PZkiXe8DhfrhFMd1XrAC/EDIARY?node-id=309-2&t=pnkbD9WrtLMEfFqc-1"
              tone="mint"
              icon={<BookOpen className="w-3.5 h-3.5" />}
            >
              eDiary
            </ExpPill>
          </>
        ),
        bullet: "Programmed a responsive mobile frontend using React Native and Expo to deliver an interactive personal logging app."
      }
    ],
    card: {
      color: "bg-[#A7F3D0]", // Pastel green
      items: [
        {
          desc: "Designed Barangay Connect announcement portals",
          image: "/assets/experience/barangay-announcements.png",
          url: "figma.com/barangay-connect"
        },
        {
          desc: "Prototyped Local Business Listing directories",
          image: "/assets/experience/barangay-listings.png",
          url: "figma.com/barangay-connect"
        },
        {
          desc: "Developed the eDiary mobile frontend with Expo",
          image: "/assets/experience/ediary.png",
          url: "ediary.app"
        }
      ]
    }
  }
];

function MobileExperienceCard({
  card,
}: {
  card: (typeof experiences)[number]["card"];
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const swipeStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);
  const numItems = card.items.length;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null || numItems === 0) return;
    const deltaX = e.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (deltaX < -40) {
      didSwipe.current = true;
      setSlideIndex((prev) => (prev + 1) % numItems);
    } else if (deltaX > 40) {
      didSwipe.current = true;
      setSlideIndex((prev) => (prev - 1 + numItems) % numItems);
    }
  };

  return (
    <div
      className={`lg:hidden mt-6 w-full max-w-[460px] mx-auto aspect-square rounded-3xl p-5 flex flex-col justify-between shadow-sm overflow-hidden ${card.color}`}
    >
      {numItems > 0 ? (
        <div className="relative w-full h-full flex flex-col justify-between pb-2">
          {/* Title Area */}
          <div className="mb-4 flex justify-start px-1 text-left">
            <motion.h4
              key={slideIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-mono font-bold tracking-tight text-[15px] sm:text-[20px] leading-[1.25] min-h-[2.5em] text-zinc-900 line-clamp-2"
            >
              {card.items[slideIndex]?.desc}
            </motion.h4>
          </div>

          {/* Carousel Area */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              swipeStartX.current = null;
            }}
            className="relative w-full flex-1 px-1 flex items-start pt-2 justify-center touch-pan-y select-none"
          >
            <div className="relative w-full aspect-[16/10]">
              {card.items.map((item, i) => {
                const diff = (i - slideIndex + numItems) % numItems;
                const isActiveCard = diff === 0;
                const itemLink =
                  "link" in item && typeof item.link === "string"
                    ? item.link
                    : undefined;

                return (
                  <motion.div
                    key={i}
                    onClick={() => {
                      if (didSwipe.current) {
                        didSwipe.current = false;
                        return;
                      }
                      if (isActiveCard && itemLink) {
                        window.open(itemLink, "_blank");
                      }
                    }}
                    animate={{
                      zIndex: numItems - diff,
                      scale: 1 - diff * 0.05,
                      x: 0,
                      y: diff * 10,
                      opacity: 1 - diff * 0.15,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`absolute inset-0 flex flex-col rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-md ${isActiveCard ? (itemLink ? "cursor-pointer" : "cursor-grab") : "pointer-events-none"}`}
                  >
                    {/* macOS Window Chrome */}
                    <div className="h-6 px-2.5 flex items-center gap-2 bg-zinc-100/95 dark:bg-zinc-800/95 shrink-0">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                        <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                        <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                      </div>
                      <div className="px-2 py-0.5 rounded-full bg-white dark:bg-zinc-900/90 text-[9px] font-mono text-zinc-500 dark:text-zinc-400 truncate max-w-[140px]">
                        {item.url}
                      </div>
                      <div className="ml-auto flex items-center gap-0.5">
                        <button
                          type="button"
                          aria-label="Previous preview"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSlideIndex((prev) => (prev - 1 + numItems) % numItems);
                          }}
                          className="p-0.5 rounded text-zinc-500 hover:text-zinc-900 hover:bg-black/5 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next preview"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSlideIndex((prev) => (prev + 1) % numItems);
                          }}
                          className="p-0.5 rounded text-zinc-500 hover:text-zinc-900 hover:bg-black/5 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="relative flex-1 w-full overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt="Project Highlight"
                          fill
                          sizes="(max-width: 640px) 90vw, 460px"
                          className={`object-cover ${"imagePosition" in item && typeof item.imagePosition === "string" ? item.imagePosition : "object-top"}`}
                          draggable={false}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="opacity-50 font-bold">Image soon</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Dots indicator */}
          <div className="mt-6 flex justify-center gap-2">
            {card.items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show preview ${i + 1}`}
                onClick={() => setSlideIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === slideIndex ? "w-6 bg-black dark:bg-white" : "w-2 bg-black/30 dark:bg-white/30 hover:bg-black/50"}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col">
          <h4 className="font-mono font-bold tracking-tight text-[18px] sm:text-[20px] leading-[1.2] text-zinc-900 dark:text-white mb-6">
            {card.items[0]?.desc}
          </h4>
          <div className="w-full flex-1 rounded-xl bg-black/10 dark:bg-black/20 flex items-center justify-center">
            <span className="text-sm font-bold opacity-50 text-black dark:text-white">
              More previews soon
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function Experience() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Set up intersection observer for scroll spy
  useEffect(() => {
    // Keep track of the intersection ratio of all sections
    const visibilityRatios = new Map<number, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute("data-index") || "0", 10);
          visibilityRatios.set(index, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let maxVisible = 0;
        let mostVisibleIndex = activeSection;

        // Find the currently most visible section overall
        visibilityRatios.forEach((ratio, index) => {
          // If a section is significantly visible, prefer the first one that appears or the one taking up most space
          if (ratio > maxVisible) {
            maxVisible = ratio;
            mostVisibleIndex = index;
          }
        });

        if (maxVisible > 0 && mostVisibleIndex !== activeSection) {
          setActiveSection(mostVisibleIndex);
        }
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    document.querySelectorAll(".experience-item").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeSection]);

  // Reset carousel index on section change
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [activeSection]);

  const isDarkMode = !mounted || theme === "dark";
  const activeData = experiences[activeSection];
  const hasImages = activeData.card.items.some(item => item.image !== "");

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = offset.x;
    if (swipe < -50 && currentImageIndex < activeData.card.items.length - 1) {
      setCurrentImageIndex((prev) => prev + 1);
    } else if (swipe > 50 && currentImageIndex > 0) {
      setCurrentImageIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto w-full">
      {/* Global Centered Header */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-[28px] md:text-[36px] font-bold tracking-tight mb-8 lg:mb-12 text-center leading-tight text-zinc-900 dark:text-white"
      >
        Experience
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] xl:grid-cols-[440px_minmax(0,640px)] justify-center gap-10 lg:gap-12 xl:gap-28">

        {/* Left Column: Sticky Card (Desktop Only) */}
        <div className="hidden lg:flex flex-col items-start relative">
          <div className="sticky top-[max(96px,calc(50svh-220px))] z-10 w-full max-w-[400px] xl:max-w-[440px] aspect-square">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`w-full h-full rounded-3xl p-8 flex flex-col justify-between ${activeData.card.color} transition-colors duration-500 overflow-hidden`}
            >
              {hasImages ? (
                <div className="relative w-full h-full flex flex-col justify-between pb-4">
                  {/* Title Area - Aligned to top */}
                  <div className="mb-4 flex justify-start px-2 text-left">
                    <motion.h4
                      key={currentImageIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="font-mono font-bold tracking-tight text-[20px] lg:text-[22px] leading-[1.25] min-h-[2.5em] text-zinc-900 line-clamp-2"
                    >
                      {activeData.card.items[currentImageIndex]?.desc}
                    </motion.h4>
                  </div>

                  {/* Carousel Area - Stacked Effect */}
                  <div className="relative w-full flex-1 px-2 flex items-start pt-2 justify-center">
                    <div className="relative w-full aspect-[16/10]">
                      {activeData.card.items.map((item, i) => {
                        const numItems = activeData.card.items.length;
                        // Calculate distance from active index (0 is active, 1 is next, etc.)
                        const diff = (i - currentImageIndex + numItems) % numItems;
                        const isActive = diff === 0;

                        return (
                          <motion.div
                            key={i}
                            drag={isActive ? "x" : false}
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(e, { offset }) => {
                              if (offset.x < -50) setCurrentImageIndex((prev) => (prev + 1) % numItems);
                              if (offset.x > 50) setCurrentImageIndex((prev) => (prev - 1 + numItems) % numItems);
                            }}
                            onClick={() => {
                              if (isActive && (item as any).link) {
                                window.open((item as any).link, '_blank');
                              }
                            }}
                            animate={{
                              zIndex: numItems - diff,
                              scale: 1 - diff * 0.05,
                              x: 0,
                              y: diff * 15,
                              opacity: 1 - diff * 0.15,
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className={`absolute inset-0 flex flex-col rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-md ${isActive ? ((item as any).link ? 'cursor-pointer active:cursor-grabbing' : 'cursor-grab active:cursor-grabbing') : 'pointer-events-none'}`}
                          >
                            {/* macOS Window Chrome */}
                            <div className="h-7 px-3 flex items-center gap-2.5 bg-zinc-100/95 dark:bg-zinc-800/95 shrink-0">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                              </div>
                              <div className="px-2.5 py-0.5 rounded-full bg-white dark:bg-zinc-900/90 text-[10px] font-mono text-zinc-500 dark:text-zinc-400 truncate max-w-[200px]">
                                {item.url}
                              </div>
                              <div className="ml-auto flex items-center gap-0.5">
                                <button
                                  type="button"
                                  aria-label="Previous preview"
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentImageIndex((prev) => (prev - 1 + numItems) % numItems);
                                  }}
                                  className="p-0.5 rounded text-zinc-500 hover:text-zinc-900 hover:bg-black/5 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label="Next preview"
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentImageIndex((prev) => (prev + 1) % numItems);
                                  }}
                                  className="p-0.5 rounded text-zinc-500 hover:text-zinc-900 hover:bg-black/5 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <div className="relative flex-1 w-full overflow-hidden">
                              {item.image ? (
                                <>
                                  <Image
                                    src={item.image}
                                    alt="Project Highlight"
                                    fill
                                    className={`object-cover ${"imagePosition" in item && typeof item.imagePosition === "string" ? item.imagePosition : "object-top"}`}
                                    draggable={false}
                                  />
                                  {(item as any).hotspots && (item as any).hotspots.map((spot: any, idx: number) => (
                                    <div
                                      key={idx}
                                      className="absolute w-[8%] h-[15%] group cursor-crosshair z-20"
                                      style={{ left: `calc(${spot.left} - 4%)`, top: `calc(${spot.top} - 7.5%)` }}
                                    >
                                      <div className={`absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 ${spot.color} text-black text-[12px] font-extrabold px-3 py-1.5 rounded-xl shadow-lg pointer-events-none whitespace-nowrap transform group-hover:-translate-y-1 scale-95 group-hover:scale-100 origin-bottom tracking-wide`}>
                                        {spot.name}
                                        {/* Speech Bubble Triangle Pointer */}
                                        <div className={`absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent ${spot.border}`} />
                                      </div>
                                    </div>
                                  ))}
                                </>
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <span className="opacity-50 font-bold">Image soon</span>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dots indicator - Moved below the stack */}
                  <div className="mt-12 flex justify-center gap-2">
                    {activeData.card.items.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImageIndex(i)}
                        className={`h-2 rounded-full transition-all duration-300 ${i === currentImageIndex ? "w-6 bg-black dark:bg-white" : "w-2 bg-black/30 dark:bg-white/30 hover:bg-black/50"}`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col">
                  <h4 className="font-mono font-bold tracking-tight text-[22px] leading-[1.25] text-zinc-900 dark:text-white mb-6">
                    {activeData.card.items[0].desc}
                  </h4>
                  <div className="w-full flex-1 rounded-xl bg-black/10 dark:bg-black/20 flex items-center justify-center">
                    <span className="text-sm font-bold opacity-50 text-black dark:text-white">More previews soon</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Right Column: Experience Timeline */}
        <div className="w-full max-w-[680px] mx-auto lg:mx-0 relative flex flex-col justify-start px-0 text-left">
          <div className="relative max-lg:[&_.vertical-timeline::before]:hidden max-lg:[&_.vertical-timeline-element-icon]:hidden max-lg:[&_.vertical-timeline-element-content]:!ml-0 max-lg:[&_.vertical-timeline-element-content]:!px-0 max-lg:[&_.vertical-timeline]:!px-0">
            <VerticalTimeline layout="1-column-left" lineColor={isDarkMode ? "#374151" : "#d1d5db"}>
              {experiences.map((exp, index) => {
                const isActive = index === activeSection;
                const theme = [
                  { hex: "#FCD34D", darkHex: "#e8cf82", textClass: "text-amber-500 dark:text-[#f3d98b]" },
                  { hex: "#91BEE6", darkHex: "#aec5df", textClass: "text-sky-700 dark:text-[#aec5df]" },
                  { hex: "#C4B5FD", darkHex: "#b5adc6", textClass: "text-violet-700 dark:text-[#b5adc6]" },
                  { hex: "#A7F3D0", darkHex: "#b0c8bd", textClass: "text-emerald-700 dark:text-[#b0c8bd]" }
                ][index];
                const activeColor = isDarkMode ? theme.darkHex : theme.hex;

                return (
                  <div key={index} data-index={index} className="experience-item">
                    <VerticalTimelineElement
                      className={`transition-all duration-500 ${isActive ? "opacity-100" : "lg:opacity-30 lg:grayscale lg:blur-[1px]"}`}
                      contentStyle={{
                        background: 'transparent',
                        boxShadow: 'none',
                        padding: '0 0 2rem 0'
                      }}
                      contentArrowStyle={{ display: 'none' }}
                      iconStyle={{
                        background: isActive ? activeColor : '#d1d5db',
                        boxShadow: isActive ? `0 0 0 4px ${activeColor}33` : '0 0 0 4px rgba(209, 213, 219, 0.2)',
                        width: '16px',
                        height: '16px',
                        left: '12px',
                        marginLeft: '0',
                        marginTop: '16px'
                      }}
                      icon={<div />}
                    >
                      <div className="flex-1 relative">
                        {/* Desktop Year */}
                        <div className="hidden xl:block absolute right-[calc(100%+76px)] w-[84px] text-right top-[16px]">
                          {exp.year.split("-").map((part, i) => (
                            <span key={i} className={`block font-mono font-semibold text-[12px] leading-tight transition-colors ${isActive ? "text-zinc-900 dark:text-white" : "text-zinc-500"}`}>
                              {i > 0 ? `- ${part}` : part}
                            </span>
                          ))}
                        </div>

                        {/* Mobile & Compact Desktop Year */}
                        <div className="xl:hidden mb-2">
                          <span className={`font-mono font-semibold text-[12px] ${isActive ? "text-zinc-900 dark:text-white" : "text-zinc-900 dark:text-white lg:text-zinc-500"}`}>
                            {exp.year.replace("-", " - ")}
                          </span>
                        </div>

                        <h3 className={`font-mono text-[20px] lg:text-[24px] font-bold tracking-tight mb-3 leading-snug transition-colors ${isActive ? theme.textClass : `${theme.textClass} lg:text-zinc-400 lg:dark:text-zinc-600`}`}>
                          {exp.title}
                        </h3>

                        <div className="space-y-6">
                          {exp.roles.map((role, rIndex) => (
                            <div key={rIndex}>
                              <h4 className={`font-sans text-[15px] lg:text-[16px] font-semibold mb-1.5 ${isActive ? "text-zinc-900 dark:text-white" : "text-zinc-900 dark:text-white lg:text-zinc-500 lg:dark:text-zinc-500"}`}>
                                {role.subtitle}
                              </h4>
                              <p className={`font-sans text-[14px] lg:text-[15px] leading-relaxed ${isActive ? "text-zinc-600 dark:text-zinc-300" : "text-zinc-600 dark:text-zinc-300 lg:text-zinc-500 lg:dark:text-zinc-600"}`}>
                                • {role.bullet}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Mobile Card (Always mounted on mobile to prevent scroll teleporting) */}
                      <MobileExperienceCard card={exp.card} />
                    </VerticalTimelineElement>
                  </div>
                );
              })}
            </VerticalTimeline>
          </div>
        </div>
      </div>
    </div>
  );
}
