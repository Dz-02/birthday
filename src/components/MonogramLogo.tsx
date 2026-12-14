"use client";

import { useId } from "react";
import { motion } from "framer-motion";

export function MonogramLogo({ className = "" }: { className?: string }) {
  const id = useId();
  const gold = `${id}-gold`;
  const glow = `${id}-glow`;

  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="M and D monogram"
      className={className}
    >
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3cb8f" />
          <stop offset="0.55" stopColor="#fff3e8" />
          <stop offset="1" stopColor="#f5a8bc" />
        </linearGradient>
        <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#4a2a63" />
          <stop offset="1" stopColor="#1a0f29" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill={`url(#${glow})`} />
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="none"
        stroke={`url(#${gold})`}
        strokeWidth="1.6"
      />
      <circle
        className="spin-slow"
        style={{ transformOrigin: "32px 32px" }}
        cx="32"
        cy="32"
        r="25"
        fill="none"
        stroke="#f3cb8f"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeDasharray="1.2 4.2"
        strokeLinecap="round"
      />

      <text
        x="22.5"
        y="45"
        textAnchor="middle"
        fontSize="25"
        fontWeight="700"
        fill={`url(#${gold})`}
        style={{ fontFamily: "var(--nf-playfair), Georgia, serif" }}
      >
        M
      </text>
      <text
        x="42"
        y="45"
        textAnchor="middle"
        fontSize="25"
        fontWeight="700"
        fill="#fff3e8"
        fillOpacity="0.92"
        style={{ fontFamily: "var(--nf-playfair), Georgia, serif" }}
      >
        D
      </text>

      <motion.path
        d="M32 23c-4.6-3.3-7.4-5.7-7.4-8.5 0-2 1.6-3.5 3.5-3.5 1.6 0 3 .9 3.9 2.4.9-1.5 2.300-2.400 3.900-2.400 1.900 0 3.500 1.500 3.500 3.500 0 2.800-2.800 5.200-7.400 8.500z"
        fill="#f5a8bc"
        style={{ transformOrigin: "32px 17px" }}
        animate={{ scale: [1, 1.22, 1, 1.15, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}
