"use client";

import { motion } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import { NAMES } from "@/data/content";

export function FooterSection({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="relative px-5 pb-16 pt-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-6 w-fit"
        >
          <Heart className="h-12 w-12 fill-rose text-rose drop-shadow-[0_0_20px_rgba(245,168,188,0.7)]" />
        </motion.div>
        <p className="font-script text-5xl text-gold sm:text-6xl">
          Happy Birthday, {NAMES.recipient}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="mt-9 inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm text-gold transition-colors hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <RotateCcw className="h-4 w-4" />
          Replay the surprise
        </button>

        <p className="mt-10 text-xs uppercase tracking-[0.25em] text-cream/50">
          Made with love by {NAMES.sender}
        </p>
      </motion.div>
    </footer>
  );
}
