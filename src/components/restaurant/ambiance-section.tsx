"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    alt: "Restaurant interior with warm lighting",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=400&fit=crop",
    alt: "Grilled meat platter",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=400&fit=crop",
    alt: "Wine and dining ambiance",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    alt: "Elegant restaurant setting",
    span: "sm:col-span-2",
  },
];

export function AmbianceSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  // Close modal on backdrop click (matches: modal.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; })
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    if (menuOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <section className="py-20 sm:py-24 px-4 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">
            The Atmosphere
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Feel the <span className="text-amber-500">Spirit</span> of Brazil
          </h2>
          <p className="text-gray-400 mt-3 max-w-md mx-auto">
            Warm lighting, handcrafted decor, and the aroma of open-flame grilling.
          </p>
        </motion.div>

        {/* Photo Gallery Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-xl ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover aspect-square sm:aspect-auto group-hover:scale-105 transition-transform duration-700 min-h-[160px] sm:min-h-[180px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Camera className="size-3.5 text-white" />
                <span className="text-white text-xs font-medium">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 📋 View Full Menu Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => setMenuOpen(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-full transition shadow-md cursor-pointer"
          >
            📋 View Full Menu
          </button>
        </div>
      </div>

      {/* ==================== MENU MODAL (Popup) ==================== */}
      {/* Matches: position:fixed; inset:0; background:rgba(0,0,0,0.95); z-index:1000; backdrop-filter:blur(4px) */}
      {menuOpen && (
        <div
          ref={modalRef}
          onClick={(e) => {
            // Close when clicking backdrop (modal background itself)
            if (e.target === modalRef.current) setMenuOpen(false);
          }}
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{
            background: "rgba(0,0,0,0.95)",
            zIndex: 1000,
            backdropFilter: "blur(4px)",
          }}
        >
          {/* Matches: background:#1a1a1a; max-width:500px; padding:24px; border-radius:28px; color:white; border:1px solid #f59e0b */}
          <div
            className="w-full"
            style={{
              background: "#1a1a1a",
              maxWidth: "500px",
              padding: "24px",
              borderRadius: "28px",
              color: "white",
              border: "1px solid #f59e0b",
            }}
          >
            <h3 className="text-2xl font-bold mb-2 text-amber-400">
              🔥 Rodizio Menu
            </h3>
            <p className="text-sm text-gray-300 mb-4">
              CHF 79 per person · Unlimited cuts
            </p>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex justify-between">
                <span>Picanha (prime sirloin)</span>
                <span className="text-amber-400">★★★★★</span>
              </li>
              <li className="flex justify-between">
                <span>Fraldinha (Brazilian brisket)</span>
                <span>—</span>
              </li>
              <li className="flex justify-between">
                <span>Costela (beef ribs)</span>
                <span>—</span>
              </li>
              <li className="flex justify-between">
                <span>Cordeiro (lamb chops)</span>
                <span>—</span>
              </li>
              <li className="flex justify-between">
                <span>Linguica (garlic sausage)</span>
                <span>—</span>
              </li>
              <li className="flex justify-between">
                <span>Feijoada (black bean stew)</span>
                <span className="text-green-400">included</span>
              </li>
              <li className="flex justify-between">
                <span>Pão de Queijo (cheese bread)</span>
                <span className="text-green-400">included</span>
              </li>
            </ul>

            <p className="text-xs text-gray-500 mb-4">
              Children under 12: <span className="text-gray-300 font-medium">CHF 39</span>
            </p>

            {/* Close button — matches: bg-white/20 hover:bg-white/30 px-5 py-2 rounded-full text-sm w-full */}
            <button
              onClick={() => setMenuOpen(false)}
              className="bg-white/20 hover:bg-white/30 px-5 py-2 rounded-full text-sm w-full transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
