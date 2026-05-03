"use client";

import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { motion } from "framer-motion";

export function LocationSection() {
  return (
    <section id="location" className="py-20 sm:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">
            Find Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Visit <span className="text-amber-500">Bossa Nova Grill</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-md mx-auto">
            Located in the heart of Zurich, just 5 minutes from Hardbrücke station.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Info Cards */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="tel:+41440001234"
              className="group flex items-start gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 hover:border-amber-500/20 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-amber-500/5 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0 group-hover:bg-amber-500/15 transition-colors">
                <Phone className="size-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Call Us</h4>
                <p className="text-amber-400 text-sm mt-0.5">+41 44 000 1234</p>
                <p className="text-gray-500 text-[11px] mt-0.5">Tap to call on mobile</p>
              </div>
            </a>

            <a
              href="https://maps.google.com/?q=Hohlstrasse+18+8004+Zurich"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 hover:border-amber-500/20 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-amber-500/5 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0 group-hover:bg-amber-500/15 transition-colors">
                <MapPin className="size-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Address</h4>
                <p className="text-gray-300 text-sm mt-0.5">Hohlstrasse 18</p>
                <p className="text-gray-500 text-[11px] mt-0.5">8004 Zurich, Switzerland</p>
              </div>
            </a>

            <div className="group flex items-start gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 hover:border-amber-500/20 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-amber-500/5 hover:-translate-y-0.5 transition-all duration-300">
              <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0 group-hover:bg-amber-500/15 transition-colors">
                <Clock className="size-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Hours</h4>
                <div className="text-xs text-gray-400 mt-0.5 space-y-0.5">
                  <p>Tue–Thu: 18:00 – 23:00</p>
                  <p>Fri–Sat: 18:00 – 00:00</p>
                  <p>Sunday: 18:00 – 22:00</p>
                  <p className="text-red-400/70">Monday: Closed</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/maps/dir/?api=1&destination=Hohlstrasse+18+8004+Zurich"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-3 rounded-xl transition-all shadow-lg shadow-amber-600/20 hover:shadow-amber-500/30 w-full"
            >
              <Navigation className="size-4" />
              Get Directions
            </a>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            className="lg:col-span-2 rounded-2xl overflow-hidden border border-white/[0.06] shadow-xl shadow-black/10 min-h-[350px] lg:min-h-[420px]"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <iframe
              title="Bossa Nova Grill Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2759.8!2d8.5083!3d47.3856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900b3a1e5b5555%3A0x123456789!2sHohlstrasse+18%2C+8004+Z%C3%BCrich!5e0!3m2!1sen!2sch!4v1700000000000!5m2!1sen!2sch"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "inherit" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[30%] contrast-[1.05]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
