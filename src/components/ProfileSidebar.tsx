"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const SMOOTH_TRANSITION = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as const,
};

const BODY_RADIUS = "48% 52% 42% 48% / 48% 44% 48% 45%";

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getIsMobile() {
  return window.innerWidth < 1024;
}

export function ProfileSidebar() {
  const isMobile = useSyncExternalStore(subscribeResize, getIsMobile, () => false);
  const [isHovered, setIsHovered] = useState(false);
  const showHoverState = isMobile || isHovered;

  return (
    <div className="relative z-10 w-[176px] sm:w-[215px] md:w-[235px] lg:w-[260px] aspect-[4/5] select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="relative w-full h-full cursor-pointer"
      >
        {/* Solid Purple Pastel Layer (Shifts symmetrically past the outline ring on left/bottom) */}
        <motion.div
          aria-hidden="true"
          animate={
            showHoverState
              ? { opacity: 1, x: -14, y: 8, rotate: -5 }
              : { opacity: 0, x: -5, y: 3, rotate: -2 }
          }
          transition={SMOOTH_TRANSITION}
          style={{ borderRadius: BODY_RADIUS }}
          className="pointer-events-none absolute inset-x-1 top-[38%] bottom-0 -z-20 bg-[#C4B5FD] will-change-transform"
        />

        {/* Primary Solid Blue Pastel Layer (Anchored flush with the suit curve, overlaps ring on right) */}
        <div
          aria-hidden="true"
          style={{ borderRadius: BODY_RADIUS }}
          className="pointer-events-none absolute inset-x-1 top-[38%] bottom-0 -z-10 bg-[#91BEE6] shadow-[0_20px_36px_-14px_rgba(0,0,0,0.16)] dark:shadow-[0_20px_42px_-10px_rgba(0,0,0,0.65)]"
        />

        {/* Intersecting Thin Outline Ring (Midway between blue & purple layers) */}
        <motion.div
          aria-hidden="true"
          animate={
            showHoverState
              ? { x: -7, y: 4, rotate: -2.5 }
              : { x: -5, y: 3, rotate: -2 }
          }
          transition={SMOOTH_TRANSITION}
          style={{ borderRadius: BODY_RADIUS }}
          className="pointer-events-none absolute inset-x-1 top-[38%] bottom-0 z-0 border-[1.5px] border-zinc-900/70 dark:border-white/50 will-change-transform"
        />

        {/* Upper-Right +++ Cluster */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="none"
          animate={
            showHoverState
              ? { x: 4, y: -3, rotate: 12 }
              : { x: 0, y: 0, rotate: 0 }
          }
          transition={SMOOTH_TRANSITION}
          className="pointer-events-none absolute -right-1 top-[24%] z-20 w-7 h-7 text-zinc-900/80 dark:text-white/80 will-change-transform"
        >
          <path
            d="M10 6V12M7 9H13M22 8V14M19 11H25M17 19V25M14 22H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Bottom-Left ///// Diagonal Hash Strokes */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 46 18"
          fill="none"
          animate={
            showHoverState
              ? { x: -4, y: 2 }
              : { x: 0, y: 0 }
          }
          transition={SMOOTH_TRANSITION}
          className="pointer-events-none absolute -left-3 bottom-[14%] z-20 w-10 h-4 text-zinc-900/80 dark:text-white/80 will-change-transform"
        >
          <path
            d="M4 15L10 3M12 15L18 3M20 15L26 3M28 15L34 3M36 15L42 3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* "this is me" Floating Pastel Callout (Top-Left, hidden on desktop default, shown on hover & mobile) */}
        <motion.div
          aria-hidden="true"
          animate={
            showHoverState
              ? { opacity: 1, scale: 1, y: 0, rotate: -5 }
              : { opacity: 0, scale: 0.84, y: 8, rotate: -9 }
          }
          transition={SMOOTH_TRANSITION}
          className="pointer-events-none absolute top-1 -left-4 sm:top-0 sm:-left-7 z-20 flex flex-col items-end will-change-transform"
        >
          <span className="px-3 py-1 rounded-full font-mono text-[11px] sm:text-[12px] font-semibold bg-[#FDE68A] text-zinc-900 border border-black/8 shadow-sm whitespace-nowrap">
            this is me
          </span>
          <svg
            viewBox="0 0 36 22"
            fill="none"
            className="w-7 h-4 -mt-0.5 mr-1 text-zinc-500 dark:text-zinc-400"
          >
            <path
              d="M4 3C13 4 21 9 29 17M29 17L22 16.5M29 17L28 10"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* 3D Pop-Out Portrait Cutout (Locked to inset-x-1 matching the blue shape) */}
        <div
          style={{ borderRadius: "0 0 42% 48% / 0 0 30% 28%" }}
          className="absolute inset-x-1 top-0 bottom-0 z-10 overflow-hidden"
        >
          <motion.div
            animate={{ scale: showHoverState ? 1.04 : 1 }}
            transition={SMOOTH_TRANSITION}
            style={{ transformOrigin: "bottom center" }}
            className="relative w-full h-full -bottom-px will-change-transform"
          >
            <Image
              src="/assets/theme/profile-cutout.png"
              alt="Daven Austhine Sumagang"
              fill
              sizes="(max-width: 640px) 176px, (max-width: 768px) 215px, (max-width: 1024px) 235px, 260px"
              className="object-contain object-bottom drop-shadow-[0_12px_18px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_14px_22px_rgba(0,0,0,0.5)]"
              preload
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
