"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FINALE } from "@/data/content";

export function LoveNotesSection() {
  return (
    <section className="relative px-5 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 60, clipPath: "inset(12% 12% 12% 12% round 2rem)" }}
        whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] border border-gold/40 shadow-[0_40px_100px_rgba(8,3,16,0.7)] sm:aspect-[3/4]"
      >
        <motion.div
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={FINALE.src}
            alt={FINALE.alt}
            fill
            sizes="(max-width: 768px) 92vw, 448px"
            className="object-cover object-[50%_70%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-7 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="font-script text-5xl text-gold sm:text-6xl"
          >
            {FINALE.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.1, duration: 0.9 }}
            className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-cream/85 sm:text-base"
          >
            {FINALE.story}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
