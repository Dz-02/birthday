"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { FAMILY_WISHES } from "@/data/content";

export function FamilyWishes() {
  const { banner, wishes } = FAMILY_WISHES;

  return (
    <section id="wishes" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p className="font-script text-3xl text-gold">{FAMILY_WISHES.kicker}</p>
          <h2 className="mt-2 font-serif text-4xl leading-tight text-cream sm:text-5xl">
            {FAMILY_WISHES.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 aspect-[4/3] max-w-3xl overflow-hidden rounded-[2rem] border border-gold/40 shadow-[0_40px_90px_rgba(8,3,16,0.65)]"
        >
          <motion.div
            initial={{ scale: 1.18 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.6, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={banner.src}
              alt={banner.alt}
              fill
              sizes="(max-width: 768px) 92vw, 768px"
              className="object-cover object-[50%_68%]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {wishes.map((w, i) => (
            <motion.figure
              key={`${w.from}-${w.relation}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.12 }}
              whileHover={{ y: -6 }}
              className={`glass rounded-3xl p-7 ${
                i === wishes.length - 1 && wishes.length % 2 === 1
                  ? "sm:col-span-2 sm:mx-auto sm:max-w-xl"
                  : ""
              }`}
            >
              <Heart className="mb-4 h-5 w-5 fill-rose text-rose" />
              <blockquote className="leading-relaxed text-cream/85">
                {w.text}
              </blockquote>
              <figcaption className="mt-5 border-t border-gold/20 pt-4">
                <span className="font-script text-3xl text-gold">{w.from}</span>
                <span className="ml-3 text-[11px] uppercase tracking-[0.2em] text-cream/50">
                  {w.relation}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-shimmer mt-16 text-center font-script text-4xl sm:text-5xl"
        >
          {FAMILY_WISHES.closing}
        </motion.p>
      </div>
    </section>
  );
}
