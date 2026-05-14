"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How does the AI Kundali analysis work?",
    a: "Our platform collects your birth details (date, time, and place of birth) and uses sophisticated AI models trained on Vedic astrological principles to generate your complete birth chart analysis, including planetary positions, house placements, Mahadasha timeline, and personalized predictions.",
  },
  {
    q: "How accurate is the AI analysis?",
    a: "The AI generates analysis based on authentic Vedic astrological calculations and principles. While it provides deep insights aligned with traditional Jyotish, we recommend treating it as a spiritual guidance tool rather than absolute prediction. The accuracy of planetary positions depends on the precision of your birth time.",
  },
  {
    q: "What if I don't know my exact birth time?",
    a: "If you don't know your exact birth time, you can opt for a 'broader life-pattern analysis' which focuses on your Moon sign and Nakshatra-based insights rather than the ascendant-specific analysis. This still provides valuable spiritual guidance.",
  },
  {
    q: "What analysis sections are included?",
    a: "Your cosmic blueprint includes: Ascendant & Moon sign analysis, Nakshatra insights, Career & Karma mapping, Love & Union compatibility, Health & Vitality patterns, Wealth analysis, complete Mahadasha timeline with 24-month forecast, and personalized Upayas (remedies) including mantras and gemstone recommendations.",
  },
  {
    q: "Is my birth data kept private?",
    a: "Absolutely. Your birth data is processed securely and used only for generating your analysis. We do not store your personal birth information on our servers after the analysis is complete. Your cosmic blueprint is generated in real-time and delivered directly to you.",
  },
  {
    q: "Can I regenerate my analysis with different focus areas?",
    a: "Yes. You can regenerate your analysis multiple times with different life concern focus areas. Each generation produces unique insights tailored to your specific questions about career, relationships, health, finances, or spiritual growth.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-28 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-royal-gold/70 mb-3 block">
            Cosmic Queries
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cosmic-white">Frequently Asked </span>
            <span className="text-gold-gradient">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-sm font-medium text-cosmic-white pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-royal-gold/60 shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === i ? "max-h-60" : "max-h-0"
                }`}
              >
                <div className="px-5 pb-5 text-sm text-cosmic-white/50 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
