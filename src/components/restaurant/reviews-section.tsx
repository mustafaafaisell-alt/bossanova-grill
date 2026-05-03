"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    text: "Unforgettable food and unmatched warmth – a Zurich gem. The picanha was the best I've ever had outside of Brazil.",
    author: "Frances Logue",
    rating: 4.5,
    avatar: "FL",
    date: "2 weeks ago",
  },
  {
    id: 2,
    text: "The rodizio experience was phenomenal. Every cut was cooked to perfection and the staff was incredibly attentive. Will be back!",
    author: "Marco Schneider",
    rating: 5,
    avatar: "MS",
    date: "1 month ago",
  },
  {
    id: 3,
    text: "Best Brazilian restaurant outside of Brazil. The picanha alone is worth the trip. Live samba music made it magical!",
    author: "Ana Rodriguez",
    rating: 5,
    avatar: "AR",
    date: "3 weeks ago",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`size-4 ${
            star <= Math.floor(rating)
              ? "text-amber-400 fill-amber-400"
              : star - 0.5 <= rating
              ? "text-amber-400 fill-amber-400/50"
              : "text-gray-300 dark:text-gray-600"
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 sm:py-24 px-4 bg-white/[0.02] dark:bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            What Our <span className="text-amber-500">Guests</span> Say
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-md mx-auto">
            Rated 4.6 out of 5 on Google with over 192 reviews
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-2xl p-6 hover:border-amber-500/20 hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-amber-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <Quote className="size-8 text-amber-500/20 mb-3 group-hover:text-amber-500/30 transition-colors" />
                <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/[0.06] dark:border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-amber-500/15 text-amber-400 flex items-center justify-center text-xs font-semibold group-hover:shadow-md group-hover:shadow-amber-500/10 transition-shadow">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{review.author}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">{review.date}</p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Badge */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="https://www.google.com/maps/place/Hohlstrasse+18,+8004+Z%C3%BCrich/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white/[0.04] dark:bg-white/[0.04] border border-white/[0.08] dark:border-white/[0.08] rounded-full px-5 py-2.5 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-amber-500/5 hover:-translate-y-0.5 transition-all duration-300"
          >
            <svg className="size-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Reviewed on{" "}
              <span className="font-semibold text-gray-900 dark:text-white">Google</span>
            </span>
            <div className="flex items-center gap-1">
              <Star className="size-3.5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-semibold text-gray-900 dark:text-white">4.6</span>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
