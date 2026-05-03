"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu, Flame, Sun, Moon } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Find Us", href: "#location" },
  { label: "Reservations", href: "#reservation" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "dark:bg-black/80 bg-white/80 backdrop-blur-lg shadow-lg shadow-black/5 dark:shadow-black/20 border-b border-gray-200/50 dark:border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <Flame className="size-7 text-amber-500 group-hover:text-amber-400 transition-colors" />
          <div className="text-xl sm:text-2xl font-bold tracking-wider">
            BOSSA NOVA{" "}
            <span className="text-amber-500">GRILL</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-500/5 rounded-lg transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Theme + Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle - CSS-only approach */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="size-9 text-gray-600 dark:text-gray-300 hover:text-amber-500 hover:bg-amber-500/5"
            aria-label="Toggle theme"
          >
            <Sun className="size-[18px] dark:hidden" />
            <Moon className="size-[18px] hidden dark:inline" />
          </Button>

          <Button
            asChild
            className="hidden sm:inline-flex bg-amber-600 hover:bg-amber-500 text-white rounded-full px-5 font-semibold shadow-lg shadow-amber-600/20 hover:shadow-amber-500/30 transition-all"
          >
            <a href="#reservation">Book a Table</a>
          </Button>

          {/* Mobile Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-gray-600 dark:text-gray-300 hover:text-amber-500 hover:bg-amber-500/5"
              >
                <Menu className="size-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 dark:bg-black/95 bg-white/95 backdrop-blur-xl dark:border-white/10 border-gray-200"
            >
              <SheetTitle className="text-amber-500 text-lg font-bold tracking-wider">
                BOSSA NOVA GRILL
              </SheetTitle>
              <nav className="flex flex-col gap-1 mt-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-500/5 rounded-lg transition-all font-medium"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-4 px-4">
                  <Button
                    asChild
                    className="w-full bg-amber-600 hover:bg-amber-500 text-white rounded-full font-semibold"
                  >
                    <a href="#reservation">Book a Table</a>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
