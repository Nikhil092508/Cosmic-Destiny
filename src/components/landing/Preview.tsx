"use client";

import { motion } from "framer-motion";
import KundaliChart from "@/components/KundaliChart";
import { Sparkles } from "lucide-react";

export default function Preview() {
  return (
    <section id="preview" className="relative py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-royal-gold/70 mb-3 block">
            Vedic Blueprint
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cosmic-white">Interactive </span>
            <span className="text-gold-gradient">Kundali Chart</span>
          </h2>
          <p className="text-cosmic-white/45 max-w-xl mx-auto text-sm sm:text-base">
            North Indian style Rasi chart with real-time hover interactions,
            planet placements, and zodiac sign mapping.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <KundaliChart />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <Sparkles className="w-5 h-5 text-royal-gold" />
                <h3 className="text-lg font-semibold text-cosmic-white">
                  What You Get
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Full North Indian Lagna chart with all 12 houses",
                  "9 celestial body placements (Sun through Ketu)",
                  "Zodiac sign mapping for each house",
                  "Interactive hover tooltips with detailed info",
                  "Ascendant (Lagna) indicator with golden glow",
                  "Responsive SVG rendering on all devices",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-cosmic-white/60">
                    <span className="text-royal-gold mt-0.5 text-xs">◆</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-royal-gold/80 mb-3">
                Demo Planet Placements
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { planet: "Ju", house: 1, color: "#fbbf24" },
                  { planet: "Su", house: 2, color: "#fbbf24" },
                  { planet: "Mo", house: 4, color: "#e2e8f0" },
                  { planet: "Ra", house: 5, color: "#8b5cf6" },
                  { planet: "Sa", house: 7, color: "#6b7280" },
                  { planet: "Me", house: 8, color: "#4ade80" },
                  { planet: "Ma", house: 10, color: "#ef4444" },
                  { planet: "Ve", house: 10, color: "#f472b6" },
                  { planet: "Ke", house: 11, color: "#fb923c" },
                ].map((p, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium"
                    style={{
                      background: `${p.color}15`,
                      color: p.color,
                      border: `1px solid ${p.color}30`,
                    }}
                  >
                    {p.planet} → H{p.house}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
