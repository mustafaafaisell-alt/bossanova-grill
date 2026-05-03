"use client";

import { Button } from "@/components/ui/button";
import { Star, Clock, MapPin, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center px-4 overflow-hidden bg-black"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Animated accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-8 w-px h-32 bg-gradient-to-b from-transparent via-amber-500/40 to-transparent"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 -right-8 w-px h-40 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent"
          animate={{ y: [0, -50, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-amber-500/20"
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-1.5 h-1.5 rounded-full bg-amber-500/15"
          animate={{ y: [0, 15, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-amber-400 text-xs sm:text-sm font-medium tracking-wide uppercase">
              Now Open for the Season
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight text-white">
            Fire. Meat.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Soul.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 max-w-lg mx-auto">
            Authentic Brazilian Rodizio &bull; Premium Cuts &bull; Live Music
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-amber-600 hover:bg-amber-500 text-white rounded-full px-8 text-base font-semibold shadow-lg shadow-amber-600/25 hover:shadow-amber-500/35 hover:shadow-xl transition-all h-12"
            >
              <a href="#reservation">Reserve a Table →</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 hover:text-white rounded-full px-8 text-base font-semibold transition-all h-12 bg-white/5 backdrop-blur-sm"
            >
              <a href="#menu">Explore Menu</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-1.5">
              <Star className="size-4 text-amber-500 fill-amber-500" />
              <span>
                <strong className="text-white">4.6</strong> (192 reviews)
              </span>
            </div>
            <a
              href="tel:+41440001234"
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Clock className="size-4 text-amber-500" />
              <span>Daily 18:00 – 23:00</span>
            </a>
            <a
              href="https://maps.google.com/?q=Hohlstrasse+18+8004+Zurich"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <MapPin className="size-4 text-amber-500" />
              <span>Zurich, Hohlstrasse 18</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <a
          href="#highlights"
          className="flex flex-col items-center gap-1 text-gray-500 hover:text-amber-400 transition-colors"
        >
          <span className="text-xs tracking-wider uppercase">Scroll</span>
          <ChevronDown className="size-4" />
        </a>
      </motion.div>
    </section>
  );
}
