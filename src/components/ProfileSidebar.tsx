"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export function ProfileSidebar() {
  return (
    <div className="relative z-10 w-[176px] sm:w-[215px] md:w-[235px] lg:w-[260px] aspect-[4/5]">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full h-full"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none hidden dark:block absolute inset-x-3 top-6 bottom-2 -z-10 rounded-full bg-gradient-to-tr from-[#91BEE6]/22 via-[#C4B5FD]/22 to-[#A7F3D0]/18 blur-3xl"
        />
        <Image
          src="/assets/theme/profile-cutout.png"
          alt="Daven Austhine Sumagang"
          fill
          sizes="(max-width: 640px) 176px, (max-width: 768px) 215px, (max-width: 1024px) 235px, 260px"
          className="object-contain object-bottom transition-transform duration-500 hover:scale-[1.02] dark:drop-shadow-[0_0_24px_rgba(196,181,253,0.14)]"
          preload
        />
      </motion.div>
    </div>
  );
}
