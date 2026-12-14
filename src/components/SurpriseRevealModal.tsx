"use client";

import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift } from "lucide-react";
import { NAMES } from "@/data/content";

export function SurpriseRevealModal({ onOpen }: { onOpen: () => void }) {
  const handleOpen = () => {
    const colors = ["#f5a8bc", "#f3cb8f", "#bba8ec", "#fff3e8"];
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.65 }, colors });
    setTimeout(
      () =>
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 70,
          origin: { x: 0, y: 0.7 },
          colors,
        }),
      180,
    );
    setTimeout(
      () =>
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 70,
          origin: { x: 1, y: 0.7 },
          colors,
        }),
      180,
    );
    onOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_35%,#3a1f52_0%,#1e1230_50%,#120b1e_100%)] px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-10"
      >
        <span className="pulse-ring absolute inset-0 rounded-full border border-gold/60" />
        <span
          className="pulse-ring absolute inset-0 rounded-full border border-rose/60"
          style={{ animationDelay: "1.2s" }}
        />
        <div className="sway relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-rose to-gold shadow-[0_0_70px_rgba(245,168,188,0.55)]">
          <Gift className="h-12 w-12 text-night" strokeWidth={1.6} />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-script text-4xl text-gold sm:text-5xl"
      >
        Hey {NAMES.recipient}…
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-3 max-w-md font-serif text-2xl leading-snug text-cream sm:text-3xl"
      >
        I made something special, just for you.
      </motion.h1>

      <motion.button
        type="button"
        onClick={handleOpen}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="mt-10 rounded-full bg-gradient-to-r from-rose via-gold to-rose px-9 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-night shadow-[0_10px_40px_rgba(245,168,188,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        Open your surprise
      </motion.button>
    </motion.div>
  );
}
