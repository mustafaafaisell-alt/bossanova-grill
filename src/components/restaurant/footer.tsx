"use client";

import { Flame, Phone } from "lucide-react";

export function Footer() {
  return (
    <>
      {/* CTA Banner above footer */}
      <div className="bg-amber-600/10 border-b border-amber-500/10">
        <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold">
              Ready for an unforgettable evening?
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Book your table now and experience the best of Brazilian cuisine.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+41440001234"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-medium px-5 py-3 rounded-full hover:bg-white/10 transition-all text-sm no-underline"
            >
              <Phone className="size-4" />
              Call Now
            </a>
            <a
              href="#reservation"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-full transition-all shadow-lg shadow-amber-600/20 no-underline"
            >
              <Flame className="size-4" />
              Reserve a Table
            </a>
          </div>
        </div>
      </div>

      {/* ==================== FOOTER ==================== */}
      {/* Matches: border-t border-white/10 py-6 mt-16 text-center text-gray-500 text-xs */}
      <footer className="border-t border-white/10 py-6 mt-0 text-center text-gray-500 text-xs">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3">
          <p>&copy; 2026 BOSSA NOVA Grill &ndash; Hohlstrasse 18, Zurich</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition no-underline text-gray-500">
              Privacy
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition no-underline text-gray-500">
              <i className="fab fa-instagram"></i> Instagram
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
