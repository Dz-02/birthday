"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { SurpriseRevealModal } from "@/components/SurpriseRevealModal";
import { HeroSection } from "@/components/HeroSection";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ReasonsSection } from "@/components/ReasonsSection";
import { VirtualCandle } from "@/components/VirtualCandle";
import { LoveNotesSection } from "@/components/LoveNotesSection";
import { LoveLetter } from "@/components/LoveLetter";
import { FamilyWishes } from "@/components/FamilyWishes";
import { FooterSection } from "@/components/FooterSection";
import { FloatingParticles } from "@/components/FloatingParticles";

export default function Home() {
  const [closed, setClosed] = useState(true);

  useEffect(() => {
    document.body.style.overflow = closed ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [closed]);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setClosed(true), 600);
  };

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        {closed && (
          <SurpriseRevealModal
            key="gate"
            onOpen={() => setClosed(false)}
          />
        )}
      </AnimatePresence>

      <FloatingParticles />
      <Navbar />
      <main className="relative z-10">
        <HeroSection opened={!closed} />
        <PhotoGallery />
        <ReasonsSection />
        <VirtualCandle />
        <LoveNotesSection />
        <LoveLetter />
        <FamilyWishes />
      </main>
      <div className="relative z-10">
        <FooterSection onReplay={handleReplay} />
      </div>
    </div>
  );
}
