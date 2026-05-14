"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Entrepreneur, Mumbai",
    text: "The AI analysis was eerily accurate. It predicted my career transition period and suggested remedies that genuinely helped me find clarity during a difficult phase.",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    role: "Software Engineer, Bangalore",
    text: "I was skeptical at first, but the depth of Mahadasha analysis blew me away. The career insights aligned perfectly with what I was experiencing.",
    rating: 5,
  },
  {
    name: "Deepa Krishnan",
    role: "Doctor, Chennai",
    text: "The relationship karma analysis helped me understand patterns I had been repeating. The remedies section was thoughtful and practical. Truly a premium experience.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Finance Director, Delhi",
    text: "The wealth analysis accurately described my financial patterns. The Kundali chart visualization is stunning — feels like using a luxury app from the future.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-deep-purple/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-royal-gold/70 mb-3 block">
            Celestial Voices
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cosmic-white">What Seekers </span>
            <span className="text-gold-gradient">Discover</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star
                    key={si}
                    className="w-4 h-4 text-royal-gold fill-royal-gold"
                  />
                ))}
              </div>
              <div className="relative mb-4">
                <Quote className="absolute -top-1 -left-1 w-6 h-6 text-royal-gold/20" />
                <p className="text-sm text-cosmic-white/60 leading-relaxed pl-6">
                  {t.text}
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-glass-border">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-royal-gold/30 to-nebula-purple/30 flex items-center justify-center text-sm font-bold text-royal-gold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-medium text-cosmic-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-cosmic-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
