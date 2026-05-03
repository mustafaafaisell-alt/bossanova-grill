"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/restaurant/header";
import { HeroSection } from "@/components/restaurant/hero-section";
import { HighlightsSection } from "@/components/restaurant/highlights-section";
import { AmbianceSection } from "@/components/restaurant/ambiance-section";
import { ReviewsSection } from "@/components/restaurant/reviews-section";
import { MenuSection } from "@/components/restaurant/menu-section";
import { ReservationSection } from "@/components/restaurant/reservation-section";
import { LocationSection } from "@/components/restaurant/location-section";
import { Footer } from "@/components/restaurant/footer";
import { CalendarCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomePage() {
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past the hero (about 80% of viewport)
      setShowFloatingBtn(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HighlightsSection />
        <AmbianceSection />
        <ReviewsSection />
        <MenuSection />
        <ReservationSection />
        <LocationSection />
      </main>
      <Footer />

      {/* Sticky Mobile "Book Now" Floating Button */}
      <AnimatePresence>
        {showFloatingBtn && (
          <motion.a
            href="#reservation"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-3.5 rounded-full shadow-xl shadow-amber-600/30 hover:shadow-amber-500/40 transition-all active:scale-95"
            aria-label="Book a table"
          >
            <CalendarCheck className="size-5" />
            <span className="text-sm">Book Now</span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
