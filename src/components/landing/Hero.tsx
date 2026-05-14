"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Orbit, Eye } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Nebula Background Layers */}
      <div className="absolute inset-0 bg-nebula-gradient opacity-60" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-nebula-purple/20 blur-[120px] animate-drift" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-nebula-blue/15 blur-[100px] animate-drift" style={{ animationDelay: "-5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-royal-gold/[0.03] blur-[80px]" />

      {/* Mandala Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[300, 400, 520, 650].map((size, i) => (
          <div
            key={i}
            className="mandala-ring"
            style={{
              width: size,
              height: size,
              top: `calc(50% - ${size / 2}px)`,
              left: `calc(50% - ${size / 2}px)`,
              animationDuration: `${60 + i * 20}s`,
              animationDirection: i % 2 === 0 ? "normal" : "reverse",
              opacity: 0.15 - i * 0.02,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs sm:text-sm font-medium text-royal-gold/80 mb-8"
          >
            <Star className="w-3.5 h-3.5" />
            AI-Powered Vedic Intelligence Engine
            <Star className="w-3.5 h-3.5" />
          </motion.div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight">
            <span className="text-gold-gradient">Decode</span>{" "}
            <span className="text-cosmic-white">the Architecture</span>
            <br />
            <span className="text-cosmic-white">of Your </span>
            <span className="text-gold-gradient">Destiny</span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-cosmic-white/55 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          >
            Ancient Vedic intelligence meets futuristic AI visualization.
            Unlock your cosmic blueprint through deep Kundali analysis,
            Mahadasha timelines, and personalized spiritual remedies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/generate">
              <button className="btn-cosmic text-base px-10 py-4 flex items-center gap-2.5 group">
                <Orbit className="w-5 h-5" />
                Unlock Your Destiny
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <a href="#preview">
              <button className="btn-cosmic-outline text-sm px-8 py-3.5 flex items-center gap-2">
                <Eye className="w-4 h-4" />
                See Demo Chart
              </button>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
            {[
              { value: "12", label: "Houses Analyzed" },
              { value: "9", label: "Celestial Bodies" },
              { value: "27", label: "Nakshatras" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-gold-gradient">
                  {stat.value}
                </div>
                <div className="text-xs text-cosmic-white/40 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-midnight to-transparent" />
    </section>
  );
}
