"use client";

import { motion } from "framer-motion";
import { Compass, Gift, Heart, Smile, Sparkles, Sun } from "lucide-react";
import { REASONS } from "@/data/content";

const ICONS = { Compass, Gift, Heart, Smile, Sparkles, Sun };

export function ReasonsSection() {
  return (
    <section id="reasons" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p className="font-script text-3xl text-gold">A few of many</p>
          <h2 className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
            Why I love you
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => {
            const Icon = ICONS[r.icon];
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
                whileHover={{ y: -8 }}
                className="glass group rounded-3xl p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose to-gold text-night transition-transform duration-500 group-hover:rotate-[12deg] group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-2xl text-cream">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-cream/70">{r.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
