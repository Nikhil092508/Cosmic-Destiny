"use client";

import { motion } from "framer-motion";
import { useState } from "react";

/* North Indian style diamond layout: 
   Outer square with diagonals creating 12 triangular/trapezoidal houses.
   House numbering (North Indian fixed positions):
   Top center = 1 (Lagna/Ascendant)
   Then clockwise: 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
*/

interface HouseData {
  number: number;
  sign: string;
  planets: string[];
  path: string;
  labelX: number;
  labelY: number;
  numX: number;
  numY: number;
}

const SIGNS = [
  "Ari", "Tau", "Gem", "Can", "Leo", "Vir",
  "Lib", "Sco", "Sag", "Cap", "Aqu", "Pis",
];

const SIGN_NAMES: Record<string, string> = {
  Ari: "Aries (Mesha)",
  Tau: "Taurus (Vrishabha)",
  Gem: "Gemini (Mithuna)",
  Can: "Cancer (Karka)",
  Leo: "Leo (Simha)",
  Vir: "Virgo (Kanya)",
  Lib: "Libra (Tula)",
  Sco: "Scorpio (Vrishchika)",
  Sag: "Sagittarius (Dhanu)",
  Cap: "Capricorn (Makara)",
  Aqu: "Aquarius (Kumbha)",
  Pis: "Pisces (Meena)",
};

const PLANET_COLORS: Record<string, string> = {
  Su: "#fbbf24",
  Mo: "#e2e8f0",
  Ma: "#ef4444",
  Me: "#4ade80",
  Ju: "#fbbf24",
  Ve: "#f472b6",
  Sa: "#6b7280",
  Ra: "#8b5cf6",
  Ke: "#fb923c",
  As: "#d4a843",
};

const PLANET_NAMES: Record<string, string> = {
  Su: "Sun (Surya)",
  Mo: "Moon (Chandra)",
  Ma: "Mars (Mangal)",
  Me: "Mercury (Budh)",
  Ju: "Jupiter (Guru)",
  Ve: "Venus (Shukra)",
  Sa: "Saturn (Shani)",
  Ra: "Rahu",
  Ke: "Ketu",
  As: "Ascendant (Lagna)",
};

// Default demo data
const defaultPlanets: Record<number, string[]> = {
  1: ["As", "Ju"],
  2: ["Su"],
  3: [],
  4: ["Mo"],
  5: ["Ra"],
  6: [],
  7: ["Sa"],
  8: ["Me"],
  9: [],
  10: ["Ma", "Ve"],
  11: ["Ke"],
  12: [],
};

// North Indian chart house definitions (SVG coordinates in 400x400 viewBox)
const S = 400;
const M = S / 2; // 200 center

// The North Indian chart is a square with diagonals
// Houses are in specific positions (diamond layout)
const houseDefinitions: Omit<HouseData, "sign" | "planets">[] = [
  // House 1 - Top center triangle
  { number: 1, path: `M ${M},10 L ${S-10},${M} L ${M},${M} Z`, labelX: M + 40, labelY: M - 50, numX: M + 60, numY: M - 80 },
  // House 2 - Top right triangle
  { number: 2, path: `M ${M},10 L ${S-10},${M} L ${S-10},10 Z`, labelX: S - 70, labelY: 70, numX: S - 40, numY: 40 },
  // House 3 - Right upper triangle
  { number: 3, path: `M ${S-10},10 L ${S-10},${M} L ${S-10},${M} L ${S-10},10`, labelX: S - 50, labelY: M - 20, numX: S - 30, numY: M + 5 },
  // House 4 - Right center triangle
  { number: 4, path: `M ${S-10},${M} L ${S-10},${S-10} L ${M},${M} Z`, labelX: M + 40, labelY: M + 70, numX: M + 60, numY: M + 100 },
  // House 5 - Right lower triangle
  { number: 5, path: `M ${S-10},${S-10} L ${M},${S-10} L ${S-10},${M} Z`, labelX: S - 70, labelY: S - 55, numX: S - 40, numY: S - 35 },
  // House 6 - Bottom right triangle
  { number: 6, path: `M ${M},${S-10} L ${S-10},${S-10} L ${M},${M} Z`, labelX: M + 40, labelY: S - 55, numX: M + 55, numY: S - 35 },
  // House 7 - Bottom center triangle
  { number: 7, path: `M ${M},${S-10} L 10,${M} L ${M},${M} Z`, labelX: M - 60, labelY: M + 70, numX: M - 75, numY: M + 100 },
  // House 8 - Bottom left triangle
  { number: 8, path: `M ${M},${S-10} L 10,${S-10} L 10,${M} Z`, labelX: 50, labelY: S - 55, numX: 25, numY: S - 35 },
  // House 9 - Left lower triangle
  { number: 9, path: `M 10,${M} L 10,${S-10} L ${M},${M} Z`, labelX: M - 60, labelY: M + 30, numX: 20, numY: M + 5 },
  // House 10 - Left center triangle
  { number: 10, path: `M 10,${M} L ${M},${M} L 10,10 Z`, labelX: M - 60, labelY: M - 50, numX: M - 75, numY: M - 80 },
  // House 11 - Left upper triangle
  { number: 11, path: `M 10,10 L ${M},10 L 10,${M} Z`, labelX: 50, labelY: 70, numX: 25, numY: 40 },
  // House 12 - Top left triangle
  { number: 12, path: `M ${M},10 L 10,10 L ${M},${M} Z`, labelX: M - 40, labelY: M - 20, numX: M - 20, numY: 50 },
];

interface KundaliChartProps {
  planets?: Record<number, string[]>;
  ascendantSign?: number; // 0-11 index into SIGNS
  interactive?: boolean;
}

export default function KundaliChart({
  planets = defaultPlanets,
  ascendantSign = 0,
  interactive = true,
}: KundaliChartProps) {
  const [hoveredHouse, setHoveredHouse] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);

  const houses: HouseData[] = houseDefinitions.map((def, i) => ({
    ...def,
    sign: SIGNS[(ascendantSign + i) % 12],
    planets: planets[i + 1] || [],
  }));

  return (
    <div className="relative w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        <svg
          viewBox={`0 0 ${S} ${S}`}
          className="w-full h-full kundali-chart"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background glow */}
          <defs>
            <radialGradient id="chartGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(212, 168, 67, 0.06)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect x="0" y="0" width={S} height={S} fill="url(#chartGlow)" rx="8" />

          {/* Outer border */}
          <rect
            x="10" y="10" width={S - 20} height={S - 20}
            fill="none"
            stroke="rgba(212, 168, 67, 0.3)"
            strokeWidth="2"
            rx="4"
          />

          {/* Diagonal lines */}
          <line x1="10" y1="10" x2={S - 10} y2={S - 10} stroke="rgba(212, 168, 67, 0.2)" strokeWidth="1.5" />
          <line x1={S - 10} y1="10" x2="10" y2={S - 10} stroke="rgba(212, 168, 67, 0.2)" strokeWidth="1.5" />

          {/* Mid lines */}
          <line x1={M} y1="10" x2={S - 10} y2={M} stroke="rgba(212, 168, 67, 0.2)" strokeWidth="1" />
          <line x1={S - 10} y1={M} x2={M} y2={S - 10} stroke="rgba(212, 168, 67, 0.2)" strokeWidth="1" />
          <line x1={M} y1={S - 10} x2="10" y2={M} stroke="rgba(212, 168, 67, 0.2)" strokeWidth="1" />
          <line x1="10" y1={M} x2={M} y2="10" stroke="rgba(212, 168, 67, 0.2)" strokeWidth="1" />

          {/* House areas (for hover interaction) */}
          {houses.map((house) => (
            <g key={house.number}>
              {/* House number */}
              <text
                x={house.numX}
                y={house.numY}
                className="house-number"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="10"
                fill="rgba(212, 168, 67, 0.4)"
              >
                {house.number}
              </text>

              {/* Sign abbreviation */}
              <text
                x={house.numX}
                y={house.numY + 14}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="9"
                fill="rgba(124, 147, 199, 0.6)"
                fontWeight="500"
              >
                {house.sign}
              </text>

              {/* Planets */}
              {house.planets.map((planet, pi) => (
                <g key={planet}>
                  <text
                    x={house.labelX}
                    y={house.labelY + pi * 18}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="13"
                    fontWeight="600"
                    fill={PLANET_COLORS[planet] || "#e8e6f0"}
                    filter={hoveredHouse === house.number ? "url(#glow)" : undefined}
                    className="planet-text transition-all duration-300"
                    style={{ cursor: interactive ? "pointer" : "default" }}
                    onMouseEnter={(e) => {
                      if (!interactive) return;
                      setHoveredHouse(house.number);
                      const rect = (e.target as SVGTextElement).getBoundingClientRect();
                      setTooltip({
                        x: rect.x + rect.width / 2,
                        y: rect.y - 10,
                        content: `${PLANET_NAMES[planet]} in House ${house.number} (${SIGN_NAMES[house.sign]})`,
                      });
                    }}
                    onMouseLeave={() => {
                      setHoveredHouse(null);
                      setTooltip(null);
                    }}
                  >
                    {planet}
                  </text>
                </g>
              ))}

              {/* Lagna marker for House 1 */}
              {house.number === 1 && (
                <text
                  x={M + 10}
                  y={M - 30}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="10"
                  fontWeight="700"
                  fill="#d4a843"
                  className="lagna-marker"
                >
                  ▲ ASC
                </text>
              )}
            </g>
          ))}

          {/* Center diamond border glow */}
          <rect
            x={M - 60}
            y={M - 60}
            width="120"
            height="120"
            fill="rgba(13, 21, 40, 0.4)"
            stroke="rgba(212, 168, 67, 0.15)"
            strokeWidth="1"
            transform={`rotate(45, ${M}, ${M})`}
          />

          {/* Center label */}
          <text
            x={M}
            y={M - 8}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontWeight="700"
            fill="rgba(212, 168, 67, 0.7)"
          >
            RASI
          </text>
          <text
            x={M}
            y={M + 8}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="9"
            fill="rgba(232, 230, 240, 0.4)"
          >
            CHART
          </text>
        </svg>
      </motion.div>

      {/* Tooltip */}
      {tooltip && interactive && (
        <div
          className="fixed z-50 glass px-3 py-2 text-xs text-cosmic-white/90 pointer-events-none whitespace-nowrap"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: "translate(-50%, -100%)",
          }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  );
}
