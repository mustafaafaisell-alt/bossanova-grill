"use client";

import { Flame, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] dark:border-white/[0.06] mt-auto">
      {/* CTA Banner */}
      <div className="bg-amber-600/10 dark:bg-amber-600/10 border-b border-amber-500/10">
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
              className="inline-flex items-center gap-2 border border-white/20 dark:border-white/20 text-white font-medium px-5 py-3 rounded-full hover:bg-white/10 transition-all text-sm"
            >
              <Phone className="size-4" />
              Call Now
            </a>
            <a
              href="#reservation"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-full transition-all shadow-lg shadow-amber-600/20 hover:shadow-amber-500/30"
            >
              <Flame className="size-4" />
              Reserve a Table
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="size-6 text-amber-500" />
              <span className="text-lg font-bold tracking-wider">
                BOSSA NOVA <span className="text-amber-500">GRILL</span>
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-500 text-xs leading-relaxed mb-4">
              Authentic Brazilian steakhouse in the heart of Zurich. Premium
              cuts, warm hospitality, and the vibrant spirit of Brazil.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 rounded-lg bg-white/[0.05] dark:bg-white/[0.05] border border-white/[0.08] dark:border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/20 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 rounded-lg bg-white/[0.05] dark:bg-white/[0.05] border border-white/[0.08] dark:border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/20 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Menu", href: "#menu" },
                { label: "Reviews", href: "#reviews" },
                { label: "Find Us", href: "#location" },
                { label: "Reservations", href: "#reservation" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-500 dark:text-gray-500 text-xs hover:text-amber-500 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Opening Hours</h4>
            <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-500">
              <li className="flex justify-between">
                <span>Tue – Thu</span>
                <span className="text-gray-400 dark:text-gray-400">18:00 – 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Fri – Sat</span>
                <span className="text-gray-400 dark:text-gray-400">18:00 – 00:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-gray-400 dark:text-gray-400">18:00 – 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Monday</span>
                <span className="text-red-400/70">Closed</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://maps.google.com/?q=Hohlstrasse+18+8004+Zurich"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-500 hover:text-amber-500 transition-colors"
                >
                  <MapPin className="size-3.5 text-amber-500 mt-0.5 shrink-0" />
                  <span>Hohlstrasse 18, 8004 Zurich, Switzerland</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+41440001234"
                  className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 hover:text-amber-500 transition-colors"
                >
                  <Phone className="size-3.5 text-amber-500 shrink-0" />
                  <span>+41 44 000 1234</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@bossanovagrill.ch"
                  className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 hover:text-amber-500 transition-colors"
                >
                  <Mail className="size-3.5 text-amber-500 shrink-0" />
                  <span>info@bossanovagrill.ch</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/[0.06] dark:bg-white/[0.06]" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-500">
          <span>&copy; 2026 BOSSA NOVA Grill. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-amber-500 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors">
              Impressum
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
