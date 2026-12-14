"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Cake, ChevronDown, Heart, Sparkles } from "lucide-react";
import { HERO, NAMES } from "@/data/content";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const letter: Variants = {
  hidden: { opacity: 0, y: 60, rotate: 6 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { delay: 0.5 + i * 0.09, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection({ opened }: { opened: boolean }) {
  return (
    <section className="relative flex min-h-svh items-center px-5 pb-20 pt-24">
      <motion.div
        variants={container}
        initial="hidden"
        animate={opened ? "show" : "hidden"}
        className="mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <motion.div
            variants={rise}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold backdrop-blur sm:text-xs"
          >
            <Sparkles className="h-4 w-4" />
            {HERO.kicker}
          </motion.div>

          <motion.p
            variants={rise}
            className="font-script text-5xl text-rose sm:text-6xl"
          >
            Happy Birthday
          </motion.p>

          <h1
            aria-label={NAMES.recipient}
            className="mt-1 flex font-serif text-[5.5rem] font-bold leading-none sm:text-[8rem] lg:text-[9.5rem]"
          >
            {NAMES.recipient.split("").map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden
                custom={i}
                variants={letter}
                className="text-shimmer inline-block pb-2"
              >
                {ch}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={rise}
            className="mt-6 max-w-md text-base leading-relaxed text-cream/75 sm:text-lg"
          >
            {HERO.subtitle}
          </motion.p>

          <motion.a
            variants={rise}
            href="#story"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose to-gold px-7 py-3.5 text-sm font-semibold text-night shadow-[0_10px_36px_rgba(245,168,188,0.35)]"
          >
            <Heart className="h-4 w-4 fill-night" />
            Start our story
          </motion.a>
        </div>

        <motion.div variants={rise} className="relative mx-auto">
          <div className="spin-slow absolute -inset-4 rounded-t-full rounded-b-[2rem] bg-[conic-gradient(from_0deg,#f5a8bc,#f3cb8f,#bba8ec,#f5a8bc)] opacity-60 blur-md" />
          <div className="relative aspect-[3/4] w-[min(76vw,370px)] overflow-hidden rounded-t-full rounded-b-[2rem] border-[3px] border-gold/70 shadow-[0_30px_80px_rgba(8,3,16,0.6)]">
            <Image
              src={HERO.photo.src}
              alt={HERO.photo.alt}
              fill
              priority
              sizes="(max-width: 768px) 76vw, 370px"
              className="object-cover object-[50%_40%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -left-4 bottom-12 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium sm:-left-10"
          >
            <Cake className="h-5 w-5 text-gold" /> Birthday boy
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -right-3 top-16 flex h-14 w-14 items-center justify-center rounded-full sm:-right-8"
          >
            <Heart className="h-6 w-6 fill-rose text-rose" />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#story"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gold/80"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="block"
        >
          <ChevronDown className="h-7 w-7" />
        </motion.span>
      </motion.a>
    </section>
  );
}
