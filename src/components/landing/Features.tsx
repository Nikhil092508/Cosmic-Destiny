"use client";

import { motion } from "framer-motion";
import {
  Brain,
  BarChart3,
  Heart,
  Shield,
  Coins,
  Clock,
  Gem,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Kundali Engine",
    desc: "Deep Vedic analysis powered by advanced AI. Your birth chart decoded with precision.",
    color: "#38bdf8",
  },
  {
    icon: BarChart3,
    title: "Career & Karma Map",
    desc: "10th house analysis, Saturn placement, leadership potential and career turning points.",
    color: "#d4a843",
  },
  {
    icon: Heart,
    title: "Love & Union Insights",
    desc: "7th house Venus analysis, relationship karma, emotional patterns and marriage timing.",
    color: "#f472b6",
  },
  {
    icon: Shield,
    title: "Health & Vitality",
    desc: "Mental energy patterns, stress indicators, lifestyle advice and emotional balance.",
    color: "#4ade80",
  },
  {
    icon: Coins,
    title: "Wealth / Artha Analysis",
    desc: "2nd and 11th house insights, financial patterns and wealth accumulation guidance.",
    color: "#fbbf24",
  },
  {
    icon: Clock,
    title: "Mahadasha Timeline",
    desc: "Planetary period analysis, Antardasha cycles, and 24-month karmic forecast.",
    color: "#a78bfa",
  },
  {
    icon: Gem,
    title: "Personalized Remedies",
    desc: "Mantras, gemstones, behavioral corrections, donations and spiritual practices.",
    color: "#fb923c",
  },
  {
    icon: Sparkles,
    title: "Interactive SVG Chart",
    desc: "North Indian Lagna chart with hover interactions, tooltips and glow effects.",
    color: "#67e8f9",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-royal-gold/70 mb-3 block">
            Sacred Intelligence
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gold-gradient">Comprehensive</span>{" "}
            <span className="text-cosmic-white">Cosmic Analysis</span>
          </h2>
          <p className="text-cosmic-white/45 max-w-xl mx-auto text-sm sm:text-base">
            Every aspect of your celestial blueprint, analyzed with ancient wisdom
            and modern AI intelligence.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass-card p-6 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${f.color}15` }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: f.color }}
                  />
                </div>
                <h3 className="text-base font-semibold text-cosmic-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-cosmic-white/40 leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
