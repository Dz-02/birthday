"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart } from "lucide-react";
import { CHAPTERS, type Memory } from "@/data/content";

function MemoryRow({
  memory,
  index,
  flip,
}: {
  memory: Memory;
  index: number;
  flip: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const tilt = flip ? 2.2 : -2.2;

  return (
    <div
      ref={ref}
      className={`grid items-center gap-8 md:gap-14 ${
        flip ? "md:grid-cols-[1fr_1.05fr]" : "md:grid-cols-[1.05fr_1fr]"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: tilt * 2.5, scale: 0.92 }}
        whileInView={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
        whileHover={{ rotate: 0, scale: 1.03 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className={`polaroid relative mx-auto w-full max-w-[24rem] rounded-sm p-3 pb-12 sm:p-4 sm:pb-14 ${
          flip ? "md:order-2" : ""
        }`}
      >
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-gold/70 shadow-sm"
        />
        <div
          className="relative overflow-hidden bg-dusk"
          style={{ aspectRatio: memory.ratio }}
        >
          <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[9%]">
            <Image
              src={memory.src}
              alt={memory.alt}
              fill
              sizes="(max-width: 768px) 90vw, 400px"
              className="object-cover"
              style={{ objectPosition: memory.focus ?? "50% 50%" }}
            />
          </motion.div>
        </div>
        <p className="absolute inset-x-0 bottom-3 text-center font-script text-2xl text-[#6b4457] sm:bottom-4">
          {memory.title}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: flip ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative text-center md:text-left"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 font-serif text-[7rem] font-bold leading-none text-white/[0.05] md:left-0 md:translate-x-0"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="relative inline-block rounded-full border border-rose/40 bg-rose/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-rose">
          {memory.chapter}
        </span>
        <h3 className="relative mt-4 font-serif text-3xl leading-tight text-cream sm:text-4xl">
          {memory.title}
        </h3>
        <p className="relative mx-auto mt-4 max-w-md text-base leading-relaxed text-cream/75 sm:text-lg md:mx-0">
          {memory.story}
        </p>
        <Heart className="relative mx-auto mt-6 h-5 w-5 fill-rose text-rose md:mx-0" />
      </motion.div>
    </div>
  );
}

export function PhotoGallery() {
  let counter = 0;

  return (
    <section id="story" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p className="font-script text-3xl text-gold">Our story, in memories</p>
          <h2 className="mt-2 font-serif text-4xl text-cream sm:text-6xl">
            From little Mihir to <span className="text-shimmer">us</span>
          </h2>
        </motion.div>

        {CHAPTERS.map((chapter) => (
          <div key={chapter.id} className="mt-24 sm:mt-32">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9 }}
              className="glass mx-auto max-w-xl rounded-3xl px-6 py-8 text-center"
            >
              <span className="font-serif text-sm tracking-[0.4em] text-gold">
                CHAPTER {chapter.numeral}
              </span>
              <h3 className="mt-2 font-serif text-3xl text-cream sm:text-4xl">
                {chapter.title}
              </h3>
              <p className="mt-2 text-cream/70">{chapter.blurb}</p>
            </motion.div>

            <div className="mt-16 space-y-24 sm:space-y-32">
              {chapter.memories.map((memory, i) => {
                const idx = counter++;
                return (
                  <MemoryRow
                    key={memory.src}
                    memory={memory}
                    index={idx}
                    flip={i % 2 === 1}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
