"use client";

import { Sparkles, Globe, MessageCircle, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-royal-gold" />
              <span className="text-lg font-bold text-gold-gradient">
                COSMIC DESTINY
              </span>
            </Link>
            <p className="text-sm text-cosmic-white/40 max-w-sm leading-relaxed">
              Decode the architecture of your destiny through ancient Vedic
              intelligence and futuristic AI visualization. A premium spiritual
              technology experience.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-cosmic-white mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5">
              {["Features", "Kundali Analysis", "Mahadasha", "Remedies"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-cosmic-white/40 hover:text-royal-gold transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-cosmic-white mb-4">
              Support
            </h4>
            <ul className="space-y-2.5">
              {["FAQ", "Privacy Policy", "Terms of Service", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-cosmic-white/40 hover:text-royal-gold transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="cosmic-divider my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cosmic-white/30">
            © {new Date().getFullYear()} Cosmic Destiny Interface. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Globe, MessageCircle, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-cosmic-white/30 hover:text-royal-gold hover:bg-royal-gold/10 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
