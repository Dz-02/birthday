"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import { LETTER, NAMES } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

const paper: Variants = {
  hidden: { opacity: 0, y: 120, scale: 0.9, rotate: -2 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 1.1, ease, staggerChildren: 1.1, delayChildren: 0.9 },
  },
};

const line: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease } },
};

function heartBurst() {
  const heart = confetti.shapeFromText({ text: "💖", scalar: 2 });
  confetti({
    particleCount: 36,
    spread: 110,
    startVelocity: 32,
    origin: { y: 0.6 },
    shapes: [heart],
    scalar: 2,
    flat: true,
  });
  confetti({
    particleCount: 60,
    spread: 140,
    origin: { y: 0.6 },
    colors: ["#f5a8bc", "#f3cb8f", "#fff3e8"],
  });
}

function Envelope({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return (
    <motion.div
      key="envelope"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 90, scale: 0.92 }}
      transition={{ duration: 0.8, ease }}
      className="flex flex-col items-center"
    >
      <p className="font-script text-3xl text-gold sm:text-4xl">
        A letter for you, {NAMES.recipient}
      </p>
      <p className="mt-1 text-sm text-cream/60">
        {opening ? "Opening…" : "Tap the seal to open"}
      </p>

      <button
        type="button"
        onClick={onOpen}
        disabled={opening}
        aria-label="Open the love letter"
        className="relative mt-10 h-[15rem] w-[min(88vw,26rem)] cursor-pointer [perspective:1200px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold"
      >
        <motion.div
          animate={opening ? { y: [0, -6, 0] } : { y: [0, -8, 0] }}
          transition={{ duration: opening ? 0.8 : 4, repeat: opening ? 0 : Infinity, ease: "easeInOut" }}
          className="absolute inset-0 drop-shadow-[0_30px_40px_rgba(8,3,16,0.6)]"
        >
          {/* back of the envelope */}
          <div className="absolute inset-0 rounded-md bg-gradient-to-br from-[#e2a994] to-[#c98a78]" />

          {/* letter peeking out */}
          <motion.div
            animate={{ y: opening ? -70 : 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="absolute inset-x-5 bottom-6 top-4 rounded-sm bg-[#fff8ee] shadow-md"
          >
            <div className="mx-6 mt-5 space-y-3">
              <div className="h-1.5 w-2/3 rounded-full bg-[#e8cdbd]" />
              <div className="h-1.5 w-full rounded-full bg-[#efd9cb]" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#efd9cb]" />
            </div>
          </motion.div>

          {/* front pocket */}
          <div
            className="absolute inset-0 z-10 rounded-md bg-gradient-to-br from-[#f7d5c3] to-[#eaa995]"
            style={{ clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)" }}
          />

          {/* flap */}
          <motion.div
            animate={{ rotateX: opening ? 180 : 0, zIndex: opening ? 1 : 20 }}
            transition={{ duration: 0.9, ease }}
            style={{
              transformOrigin: "top",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              backfaceVisibility: "hidden",
            }}
            className="absolute inset-x-0 top-0 h-[54%] bg-gradient-to-b from-[#f0b8a3] to-[#e09c87]"
          />

          {/* wax seal */}
          <motion.div
            animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.6 : 1 }}
            transition={{ duration: 0.5 }}
            className="absolute left-1/2 top-[54%] z-30 -translate-x-1/2 -translate-y-1/2"
          >
            <span className="pulse-ring absolute inset-0 rounded-full border border-rose-deep" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#e0728f] to-[#9c2f52] shadow-[0_6px_18px_rgba(120,20,50,0.6),inset_0_2px_4px_rgba(255,255,255,0.35)]">
              <Heart className="h-7 w-7 fill-cream text-cream" />
            </span>
          </motion.div>
        </motion.div>
      </button>
    </motion.div>
  );
}

export function LoveLetter() {
  const [opening, setOpening] = useState(false);
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      setOpen(true);
      heartBurst();
    }, 1500);
  };

  return (
    <section id="letter" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto min-h-[24rem] max-w-2xl">
        <AnimatePresence mode="wait">
          {!open ? (
            <Envelope key="envelope" opening={opening} onOpen={handleOpen} />
          ) : (
            <motion.article
              key="letter"
              variants={paper}
              initial="hidden"
              animate="show"
              className="paper relative rounded-md px-8 pb-14 pt-20 sm:px-16"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-3 rounded-sm border border-[#c9a06a]/60 sm:inset-4"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[18px] rounded-sm border border-[#c9a06a]/30 sm:inset-[22px]"
              />
              {["left-5 top-5", "right-5 top-5", "bottom-5 left-5", "bottom-5 right-5"].map((pos) => (
                <span
                  key={pos}
                  aria-hidden
                  className={`pointer-events-none absolute ${pos} text-xl leading-none text-[#c9a06a] sm:text-2xl`}
                >
                  ❦
                </span>
              ))}
              <div className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-rose-deep to-[#a63a5a] shadow-lg">
                <Heart className="h-6 w-6 fill-cream text-cream" />
              </div>

              <motion.p
                variants={line}
                className="font-signature text-5xl text-[#8b3a55] sm:text-6xl"
              >
                {LETTER.salutation}
              </motion.p>

              <div className="mt-6 space-y-[40px] font-letter text-[26px] leading-[40px] text-[#4a2d3a] sm:text-[29px]">
                {LETTER.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    variants={line}
                    className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-signature first-letter:text-[5rem] first-letter:leading-[0.75] first-letter:text-[#b04468]" : ""}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <motion.p variants={line} aria-hidden className="mt-10 text-center text-2xl tracking-[0.5em] text-[#c9a06a]">
                ✦ ❦ ✦
              </motion.p>

              <motion.div variants={line} className="mt-6 text-right">
                <p className="font-letter text-3xl text-[#6b4457]">{LETTER.closing}</p>
                <p className="mt-1 font-signature text-6xl text-[#8b3a55]">
                  {LETTER.signature}
                </p>
              </motion.div>

              <motion.p
                variants={line}
                className="mt-8 border-t border-[#b08260]/30 pt-5 font-letter text-2xl leading-snug text-[#6b4457]"
              >
                {LETTER.ps}
              </motion.p>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
