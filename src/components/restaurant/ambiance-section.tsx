"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Flame, X, Leaf, Wheat, MilkOff } from "lucide-react";
import { Button } from "@/components/ui/button";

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

const rodizioMenuItems = [
  {
    name: "Picanha",
    description: "Prime sirloin cap, the king of Brazilian BBQ",
    price: "CHF 49",
    icon: Flame,
    signature: true,
  },
  {
    name: "Fraldinha",
    description: "Brazilian beef brisket with chimichurri",
    price: "CHF 45",
    icon: Flame,
  },
  {
    name: "Costela",
    description: "Slow-roasted beef ribs, fall-off-the-bone",
    price: "CHF 42",
    icon: Flame,
  },
  {
    name: "Cordeiro",
    description: "Herb-marinated lamb chops, open flame",
    price: "CHF 55",
    icon: Flame,
  },
  {
    name: "Linguica",
    description: "Brazilian garlic sausage, smoky and spiced",
    price: "CHF 29",
    icon: Flame,
  },
  {
    name: "Feijoada",
    description: "Rich black bean stew — vegetarian option available",
    price: "CHF 29",
    icon: Leaf,
    tags: ["GF", "V"],
  },
  {
    name: "Grilled Pineapple",
    description: "Cinnamon-glazed caramelized dessert pairing",
    price: "Included",
    icon: Leaf,
    tags: ["V", "GF", "DF"],
  },
  {
    name: "Caipirinha",
    description: "Brazil's national cocktail — cachaça, lime, sugar",
    price: "CHF 18",
    icon: Leaf,
    tags: ["V", "GF", "DF"],
  },
];

export function AmbianceSection() {
  const [menuOpen, setMenuOpen] = useState(false);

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

        {/* View Full Menu Button */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button
            onClick={() => setMenuOpen(true)}
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-8 py-6 rounded-full shadow-lg shadow-amber-600/25 hover:shadow-amber-500/35 hover:shadow-xl transition-all text-base gap-2 h-auto"
          >
            <Flame className="size-5" />
            View Full Menu
          </Button>
          <p className="text-gray-500 dark:text-gray-400 text-xs mt-3">
            Rodizio fixed price: <span className="text-foreground font-semibold">CHF 79</span> per person
          </p>
        </motion.div>
      </div>

      {/* Menu Modal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal Content */}
            <motion.div
              className="relative bg-background border border-white/[0.08] dark:border-white/[0.08] rounded-2xl w-full max-w-lg max-h-[85vh] overflow-hidden shadow-2xl shadow-black/30"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* Header */}
              <div className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-white/[0.06] px-6 py-4 flex items-center justify-between z-10">
                <div>
                  <div className="flex items-center gap-2">
                    <Flame className="size-5 text-amber-500" />
                    <h3 className="text-lg font-bold">Rodizio Menu</h3>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    CHF 79 per person &bull; Unlimited service
                  </p>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="size-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Menu Items */}
              <div className="overflow-y-auto max-h-[calc(85vh-140px)] p-6 space-y-3">
                {/* Divider - Meats */}
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider">
                    Fire-Grilled Meats
                  </span>
                  <span className="flex-1 h-px bg-white/[0.06]" />
                </div>

                {rodizioMenuItems.slice(0, 5).map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group flex items-start justify-between gap-3 py-3 border-b border-white/[0.04] last:border-0"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{item.name}</h4>
                        {item.signature && (
                          <span className="text-[10px] bg-amber-500/15 text-amber-400 px-1.5 py-0.5 rounded font-medium">
                            Signature
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-amber-500 font-bold text-sm whitespace-nowrap mt-0.5">
                      {item.price}
                    </span>
                  </motion.div>
                ))}

                {/* Divider - Sides & Drinks */}
                <div className="flex items-center gap-3 mt-4 mb-1">
                  <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider">
                    Sides & Beverages
                  </span>
                  <span className="flex-1 h-px bg-white/[0.06]" />
                </div>

                {rodizioMenuItems.slice(5).map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (idx + 5) * 0.05 }}
                    className="group flex items-start justify-between gap-3 py-3 border-b border-white/[0.04] last:border-0"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{item.name}</h4>
                        {item.tags && (
                          <div className="flex gap-1">
                            {item.tags.includes("GF") && (
                              <span className="text-[9px] bg-white/[0.04] border border-white/[0.06] rounded px-1 py-px text-gray-500">GF</span>
                            )}
                            {item.tags.includes("DF") && (
                              <span className="text-[9px] bg-white/[0.04] border border-white/[0.06] rounded px-1 py-px text-gray-500">DF</span>
                            )}
                            {item.tags.includes("V") && (
                              <span className="text-[9px] bg-white/[0.04] border border-white/[0.06] rounded px-1 py-px text-gray-500">V</span>
                            )}
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                    <span className={`font-bold text-sm whitespace-nowrap mt-0.5 ${item.price === "Included" ? "text-gray-400" : "text-amber-500"}`}>
                      {item.price}
                    </span>
                  </motion.div>
                ))}

                {/* Footer info */}
                <div className="pt-4 mt-2 border-t border-white/[0.06]">
                  <div className="flex items-center justify-between text-xs">
                    <div className="text-gray-500 dark:text-gray-400">
                      <p><span className="text-foreground font-medium">Children under 12:</span> CHF 39</p>
                      <p className="mt-1">Allergen info available upon request</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
