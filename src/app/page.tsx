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

export default function HomePage() {
  const [showBookBtn, setShowBookBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBookBtn(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

      {/* ==================== STICKY MOBILE BOOK BUTTON (visible only on phones) ==================== */}
      {/* Matches: md:hidden fixed bottom-4 right-4 bg-amber-600 hover:bg-amber-700 text-white p-4 rounded-full shadow-2xl z-50 */}
      {showBookBtn && (
        <a
          href="#reservation"
          className="md:hidden fixed bottom-4 right-4 bg-amber-600 hover:bg-amber-700 text-white p-4 rounded-full shadow-2xl z-50 transition no-underline"
          style={{ fontSize: "20px", lineHeight: 1 }}
        >
          📅 Book Now
        </a>
      )}
    </div>
  );
}
