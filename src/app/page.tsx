"use client";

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
    </div>
  );
}
