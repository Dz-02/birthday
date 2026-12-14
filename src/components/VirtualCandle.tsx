"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { WISH } from "@/data/content";

const CANDLES = [92, 121, 150, 179, 208];

export function VirtualCandle() {
  const [lit, setLit] = useState(true);

  const blow = () => {
    if (!lit) return;
    setLit(false);
    const colors = ["#f5a8bc", "#f3cb8f", "#bba8ec", "#fff3e8"];
    confetti({ particleCount: 160, spread: 100, origin: { y: 0.6 }, colors });
    setTimeout(
      () => confetti({ particleCount: 90, spread: 120, startVelocity: 25, origin: { y: 0.5 }, colors }),
      250,
    );
  };

  return (
    <section id="candle" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="font-script text-3xl text-gold">It's cake time</p>
          <h2 className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            {WISH.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto mt-10 w-[min(88vw,380px)]"
        >
          <div
            className={`absolute left-1/2 top-[22%] h-48 w-48 -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-1000 ${
              lit ? "bg-gold/40 opacity-100" : "opacity-0"
            }`}
          />
          <svg
            viewBox="0 0 300 300"
            role="img"
            aria-label="A birthday cake with five candles"
            className="relative w-full overflow-visible"
          >
            <defs>
              <linearGradient id="tierA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f5a8bc" />
                <stop offset="1" stopColor="#e0728f" />
              </linearGradient>
              <linearGradient id="tierB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff3e8" />
                <stop offset="1" stopColor="#f3cb8f" />
              </linearGradient>
              <radialGradient id="flameG" cx="0.5" cy="0.7" r="0.6">
                <stop offset="0" stopColor="#fff8d6" />
                <stop offset="0.5" stopColor="#ffc857" />
                <stop offset="1" stopColor="#ff7a45" />
              </radialGradient>
            </defs>

            <ellipse cx="150" cy="268" rx="135" ry="14" fill="#2d1a42" />
            <ellipse cx="150" cy="264" rx="135" ry="14" fill="#fff3e8" opacity="0.9" />

            <rect x="40" y="188" width="220" height="76" rx="16" fill="url(#tierA)" />
            <path
              d="M40 204c0-8 6-16 16-16h188c10 0 16 8 16 16v6c-10 0-10 14-20 14s-10-10-20-10-10 16-22 16-12-12-22-12-10 14-22 14-12-12-22-12-10 12-22 12-10-14-20-14-10 10-20 10-10-14-20-14z"
              fill="#fff3e8"
            />
            <rect x="75" y="134" width="150" height="58" rx="14" fill="url(#tierB)" />
            <path
              d="M75 148c0-8 6-14 14-14h122c8 0 14 6 14 14v4c-8 0-8 10-16 10s-8-8-16-8-8 12-18 12-10-10-18-10-10 10-18 10-10-8-16-8-8 8-16 8z"
              fill="#f5a8bc"
            />
            {[95, 130, 165, 200].map((x) => (
              <circle key={x} cx={x} cy="176" r="4" fill="#e0728f" />
            ))}

            {CANDLES.map((x, i) => (
              <g key={x} onClick={blow} className="cursor-pointer">
                <rect x={x - 4} y="100" width="8" height="36" rx="2" fill="#bba8ec" />
                <rect x={x - 4} y="108" width="8" height="5" fill="#fff3e8" opacity="0.8" />
                <rect x={x - 4} y="120" width="8" height="5" fill="#fff3e8" opacity="0.8" />
                <rect x={x - 1} y="94" width="2" height="7" fill="#4a2d3a" />
                <AnimatePresence>
                  {lit && (
                    <motion.g
                      key="flame"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.2, y: -6 }}
                      transition={{ duration: 0.4 }}
                      style={{ transformOrigin: `${x}px 96px` }}
                    >
                      <ellipse
                        className="flame"
                        cx={x}
                        cy="84"
                        rx="6"
                        ry="12"
                        fill="url(#flameG)"
                        style={{ animationDelay: `${i * 0.18}s` }}
                      />
                    </motion.g>
                  )}
                </AnimatePresence>
                {!lit && (
                  <motion.path
                    d={`M${x} 94c-6-8 6-14 0-22`}
                    stroke="#fff3e8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ opacity: 0.7, pathLength: 0, y: 0 }}
                    animate={{ opacity: 0, pathLength: 1, y: -26 }}
                    transition={{ duration: 2.2, delay: i * 0.08 }}
                  />
                )}
              </g>
            ))}
          </svg>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.p
            key={lit ? "lit" : "out"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-cream/80"
          >
            {lit ? WISH.lit : WISH.out}
          </motion.p>
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={lit ? blow : () => setLit(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="mt-7 rounded-full border border-gold/50 bg-white/5 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur transition-colors hover:bg-gold/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {lit ? "Blow out the candles" : "Light them again"}
        </motion.button>
      </div>
    </section>
  );
}
