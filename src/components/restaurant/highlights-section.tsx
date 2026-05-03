"use client";

import { Beef, Wine, Music } from "lucide-react";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: Beef,
    title: "15+ Meat Cuts",
    description:
      'Picanha, fraldinha, costela – carved tableside until you say "stop".',
  },
  {
    icon: Wine,
    title: "Premium Wine List",
    description:
      "Argentinian Malbec, Chilean Carménère & Champagne curated by our sommelier.",
  },
  {
    icon: Music,
    title: "Live Samba Fridays",
    description:
      "Brazilian music and atmosphere every weekend. Feel the rhythm of Rio in Zurich.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function HighlightsSection() {
  return (
    <section id="highlights" className="py-20 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            The Bossa Nova <span className="text-amber-500">Experience</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {highlights.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="group relative bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-2xl p-8 text-center hover:bg-white/[0.06] dark:hover:bg-white/[0.06] hover:border-amber-500/20 hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-amber-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="inline-flex items-center justify-center size-14 rounded-xl bg-amber-500/10 text-amber-500 mb-5 group-hover:bg-amber-500/20 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-amber-500/10 transition-all duration-300">
                  <item.icon className="size-7" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
