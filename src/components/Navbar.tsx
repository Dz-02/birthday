"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { MonogramLogo } from "@/components/MonogramLogo";
import { NAMES } from "@/data/content";

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-rose via-gold to-lilac"
      />
      <motion.button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        whileTap={{ scale: 0.94 }}
        className="group fixed left-3 top-3 z-40 flex items-center rounded-full bg-night/55 p-1 pr-1 shadow-[0_8px_30px_rgba(8,3,16,0.5)] ring-1 ring-gold/25 backdrop-blur-md transition-colors hover:bg-night/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      >
        <MonogramLogo className="h-11 w-11 transition-transform duration-700 group-hover:rotate-[360deg]" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-script text-2xl text-gold opacity-0 transition-all duration-500 group-hover:max-w-[14rem] group-hover:pl-3 group-hover:pr-4 group-hover:opacity-100">
          {NAMES.recipient} &amp; {NAMES.sender}
        </span>
      </motion.button>
    </>
  );
}
