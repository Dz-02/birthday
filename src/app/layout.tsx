import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Dancing_Script,
  Noto_Sans_Gujarati,
  Caveat,
  Great_Vibes,
  Parisienne,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--nf-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  variable: "--nf-sans",
  subsets: ["latin"],
  display: "swap",
});

const script = Dancing_Script({
  variable: "--nf-script",
  subsets: ["latin"],
  display: "swap",
});

const gujarati = Noto_Sans_Gujarati({
  variable: "--nf-gujarati",
  subsets: ["gujarati"],
  display: "swap",
});

const hand = Caveat({
  variable: "--nf-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const signature = Great_Vibes({
  variable: "--nf-greatvibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const letterFont = Parisienne({
  variable: "--nf-parisienne",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Birthday Mihir",
  description: "A little birthday surprise for Mihir, made with love by Darshana.",
};

export const viewport: Viewport = {
  themeColor: "#120b1e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${playfair.variable} ${script.variable} ${gujarati.variable} ${hand.variable} ${signature.variable} ${letterFont.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
