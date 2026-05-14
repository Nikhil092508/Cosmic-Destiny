"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Briefcase,
  Heart,
  Activity,
  Coins,
  Clock,
  Gem,
  ArrowLeft,
  Sparkles,
  Download,
} from "lucide-react";
import Link from "next/link";
import StarField from "@/components/StarField";
import KundaliChart from "@/components/KundaliChart";
import { useRouter } from "next/navigation";

/* =========================================================
   TYPE DEFINITIONS
   ========================================================= */
interface MahadashaEntry {
  planet: string;
  period: string;
  theme: string;
  status: "past" | "current" | "future";
}

interface Mantra {
  mantra: string;
  purpose: string;
  frequency: string;
}

interface Gemstone {
  stone: string;
  planet: string;
  benefit: string;
}

interface Analysis {
  ascendant: { sign: string; signIndex: number; description: string };
  moonSign: { sign: string; description: string };
  nakshatra: { name: string; pada: number; deity: string; description: string };
  soulPurpose: string;
  karmicBlueprint: string;
  planets: Record<string, string[]>;
  career: {
    tenthHouse: string;
    saturnPlacement: string;
    leadership: string;
    entrepreneurship: string;
    techAlignment: string;
    turningPoints: string;
  };
  love: {
    seventhHouse: string;
    venusAnalysis: string;
    relationshipKarma: string;
    emotionalPatterns: string;
    marriageTendencies: string;
  };
  health: {
    mentalEnergy: string;
    stressIndicators: string;
    lifestyleAdvice: string;
    emotionalBalance: string;
  };
  wealth: {
    secondHouse: string;
    eleventhHouse: string;
    financialPatterns: string;
    wealthStyle: string;
  };
  mahadasha: {
    currentDasha: string;
    currentAntardasha: string;
    timeline: MahadashaEntry[];
    forecast24Months: string;
    karmicTransitions: string;
  };
  remedies: {
    mantras: Mantra[];
    gemstones: Gemstone[];
    behavioral: string[];
    donations: string[];
    spiritual: string[];
  };
  overview: string;
  ui?: {
    tabOverview: string;
    tabCareer: string;
    tabLove: string;
    tabHealth: string;
    tabWealth: string;
    tabMahadasha: string;
    tabRemedies: string;
    lblAscendant: string;
    lblMoonSign: string;
    lblNakshatra: string;
  };
}

interface UserData {
  fullName: string;
  gender: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
  birthState: string;
  birthCountry: string;
}

/* =========================================================
   TAB DEFINITIONS
   ========================================================= */
const getTabs = (ui?: Analysis["ui"]) => [
  { id: "overview", label: ui?.tabOverview || "Overview", icon: Compass },
  { id: "career", label: ui?.tabCareer || "Career & Karma", icon: Briefcase },
  { id: "love", label: ui?.tabLove || "Love & Union", icon: Heart },
  { id: "health", label: ui?.tabHealth || "Health & Vitality", icon: Activity },
  { id: "wealth", label: ui?.tabWealth || "Wealth / Artha", icon: Coins },
  { id: "mahadasha", label: ui?.tabMahadasha || "Mahadasha", icon: Clock },
  { id: "remedies", label: ui?.tabRemedies || "Remedies", icon: Gem },
];

/* =========================================================
   HELPER COMPONENTS
   ========================================================= */
function SectionCard({
  title,
  children,
  accent = "#d4a843",
}: {
  title: string;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 mb-5"
    >
      <h3
        className="text-sm font-semibold mb-3 flex items-center gap-2"
        style={{ color: accent }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: accent }}
        />
        {title}
      </h3>
      <div className="text-sm text-cosmic-white/60 leading-relaxed">
        {children}
      </div>
    </motion.div>
  );
}

function StatBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-card p-4 text-center">
      <div className="text-lg font-bold text-gold-gradient">{value}</div>
      <div className="text-xs text-cosmic-white/40 mt-1">{label}</div>
    </div>
  );
}

/* =========================================================
   MAIN DASHBOARD
   ========================================================= */
export default function DashboardPage() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const router = useRouter();

  useEffect(() => {
    const storedAnalysis = sessionStorage.getItem("cosmicAnalysis");
    const storedUser = sessionStorage.getItem("cosmicUserData");

    if (storedAnalysis && storedUser) {
      setAnalysis(JSON.parse(storedAnalysis));
      setUserData(JSON.parse(storedUser));
    } else {
      router.push("/generate");
    }
  }, [router]);

  if (!analysis || !userData) {
    return (
      <main className="min-h-screen bg-midnight flex items-center justify-center">
        <div className="loading-cosmic">
          <span /><span /><span />
        </div>
      </main>
    );
  }

  // Convert planets object keys (might be string) to number-indexed record
  const planetMap: Record<number, string[]> = {};
  for (let i = 1; i <= 12; i++) {
    planetMap[i] = analysis.planets?.[String(i)] || [];
  }

  const signIndex =
    typeof analysis.ascendant?.signIndex === "number"
      ? analysis.ascendant.signIndex
      : 0;

  /* =========================================================
     TAB CONTENT RENDERER
     ========================================================= */
  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <motion.div
            key="overview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Overview summary */}
            <SectionCard title="Cosmic Overview">
              <p>{analysis.overview}</p>
            </SectionCard>

            {/* Quick stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              <StatBadge label={analysis.ui?.lblAscendant || "Ascendant"} value={analysis.ascendant.sign.split(" ")[0]} />
              <StatBadge label={analysis.ui?.lblMoonSign || "Moon Sign"} value={analysis.moonSign.sign.split(" ")[0]} />
              <StatBadge label={analysis.ui?.lblNakshatra || "Nakshatra"} value={analysis.nakshatra.name} />
              <StatBadge label="Pada" value={String(analysis.nakshatra.pada)} />
            </div>

            {/* Kundali Chart */}
            <SectionCard title="Lagna Chart (Rasi)">
              <div className="max-w-sm mx-auto">
                <KundaliChart
                  planets={planetMap}
                  ascendantSign={signIndex}
                  interactive={true}
                />
              </div>
            </SectionCard>

            {/* Foundation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <SectionCard title={analysis.ui?.lblAscendant || "Ascendant / Lagna"}>
                <p>{analysis.ascendant.description}</p>
              </SectionCard>
              <SectionCard title={analysis.ui?.lblMoonSign || "Moon Sign"}>
                <p>{analysis.moonSign.description}</p>
              </SectionCard>
              <SectionCard title={analysis.ui?.lblNakshatra || "Nakshatra"}>
                <p>
                  <span className="text-royal-gold font-medium">
                    {analysis.nakshatra.name}
                  </span>{" "}
                  (Pada {analysis.nakshatra.pada}) — Deity:{" "}
                  <span className="text-accent-cyan">
                    {analysis.nakshatra.deity}
                  </span>
                </p>
                <p className="mt-2">{analysis.nakshatra.description}</p>
              </SectionCard>
              <SectionCard title="Soul Purpose">
                <p>{analysis.soulPurpose}</p>
              </SectionCard>
            </div>

            <SectionCard title="Karmic Blueprint" accent="#a78bfa">
              <p>{analysis.karmicBlueprint}</p>
            </SectionCard>
          </motion.div>
        );

      case "career":
        return (
          <motion.div
            key="career"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SectionCard title="10th House — Career & Public Life" accent="#fbbf24">
              <p>{analysis.career.tenthHouse}</p>
            </SectionCard>
            <SectionCard title="Saturn Placement" accent="#6b7280">
              <p>{analysis.career.saturnPlacement}</p>
            </SectionCard>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <SectionCard title="Leadership Potential" accent="#38bdf8">
                <p>{analysis.career.leadership}</p>
              </SectionCard>
              <SectionCard title="Entrepreneurship" accent="#4ade80">
                <p>{analysis.career.entrepreneurship}</p>
              </SectionCard>
            </div>
            <SectionCard title="Tech & Innovation Alignment" accent="#67e8f9">
              <p>{analysis.career.techAlignment}</p>
            </SectionCard>
            <SectionCard title="Career Turning Points" accent="#d4a843">
              <p>{analysis.career.turningPoints}</p>
            </SectionCard>
          </motion.div>
        );

      case "love":
        return (
          <motion.div
            key="love"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SectionCard title="7th House — Partnerships" accent="#f472b6">
              <p>{analysis.love.seventhHouse}</p>
            </SectionCard>
            <SectionCard title="Venus Analysis" accent="#f472b6">
              <p>{analysis.love.venusAnalysis}</p>
            </SectionCard>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <SectionCard title="Relationship Karma" accent="#a78bfa">
                <p>{analysis.love.relationshipKarma}</p>
              </SectionCard>
              <SectionCard title="Emotional Patterns" accent="#fb923c">
                <p>{analysis.love.emotionalPatterns}</p>
              </SectionCard>
            </div>
            <SectionCard title="Marriage Tendencies" accent="#f472b6">
              <p>{analysis.love.marriageTendencies}</p>
            </SectionCard>
          </motion.div>
        );

      case "health":
        return (
          <motion.div
            key="health"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SectionCard title="Mental Energy & Cognition" accent="#4ade80">
              <p>{analysis.health.mentalEnergy}</p>
            </SectionCard>
            <SectionCard title="Stress Indicators" accent="#ef4444">
              <p>{analysis.health.stressIndicators}</p>
            </SectionCard>
            <SectionCard title="Lifestyle Advice" accent="#38bdf8">
              <p>{analysis.health.lifestyleAdvice}</p>
            </SectionCard>
            <SectionCard title="Emotional Balance" accent="#a78bfa">
              <p>{analysis.health.emotionalBalance}</p>
            </SectionCard>
          </motion.div>
        );

      case "wealth":
        return (
          <motion.div
            key="wealth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <SectionCard title="2nd House — Accumulated Wealth" accent="#fbbf24">
              <p>{analysis.wealth.secondHouse}</p>
            </SectionCard>
            <SectionCard title="11th House — Gains & Income" accent="#fbbf24">
              <p>{analysis.wealth.eleventhHouse}</p>
            </SectionCard>
            <SectionCard title="Financial Patterns" accent="#d4a843">
              <p>{analysis.wealth.financialPatterns}</p>
            </SectionCard>
            <SectionCard title="Wealth Accumulation Style" accent="#4ade80">
              <p>{analysis.wealth.wealthStyle}</p>
            </SectionCard>
          </motion.div>
        );

      case "mahadasha":
        return (
          <motion.div
            key="mahadasha"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Current Period */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div className="glass-card p-5">
                <div className="text-xs text-cosmic-white/40 mb-1">
                  Current Mahadasha
                </div>
                <div className="text-sm font-semibold text-royal-gold">
                  {analysis.mahadasha.currentDasha}
                </div>
              </div>
              <div className="glass-card p-5">
                <div className="text-xs text-cosmic-white/40 mb-1">
                  Current Antardasha
                </div>
                <div className="text-sm font-semibold text-accent-cyan">
                  {analysis.mahadasha.currentAntardasha}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <SectionCard title="Mahadasha Timeline" accent="#a78bfa">
              <div className="space-y-4">
                {analysis.mahadasha.timeline.map((entry, i) => (
                  <div
                    key={i}
                    className={`flex gap-4 items-start p-3 rounded-xl border transition-all ${
                      entry.status === "current"
                        ? "border-royal-gold/30 bg-royal-gold/5"
                        : entry.status === "past"
                        ? "border-cosmic-white/10 opacity-60"
                        : "border-accent-cyan/20 bg-accent-cyan/5"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          entry.status === "current"
                            ? "bg-royal-gold animate-pulse"
                            : entry.status === "past"
                            ? "bg-cosmic-white/30"
                            : "bg-accent-cyan/60"
                        }`}
                      />
                      {i < analysis.mahadasha.timeline.length - 1 && (
                        <div className="w-px h-8 bg-cosmic-white/10" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-cosmic-white">
                          {entry.planet}
                        </span>
                        <span className="text-xs text-cosmic-white/40">
                          {entry.period}
                        </span>
                        {entry.status === "current" && (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-royal-gold/15 text-royal-gold font-semibold">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-cosmic-white/50">
                        {entry.theme}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="24-Month Forecast" accent="#38bdf8">
              <p>{analysis.mahadasha.forecast24Months}</p>
            </SectionCard>

            <SectionCard title="Karmic Transitions" accent="#a78bfa">
              <p>{analysis.mahadasha.karmicTransitions}</p>
            </SectionCard>
          </motion.div>
        );

      case "remedies":
        return (
          <motion.div
            key="remedies"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Mantras */}
            <SectionCard title="Sacred Mantras" accent="#fbbf24">
              <div className="space-y-4">
                {analysis.remedies.mantras.map((m, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl border border-royal-gold/10 bg-royal-gold/5"
                  >
                    <div className="text-sm font-semibold text-royal-gold mb-1">
                      {m.mantra}
                    </div>
                    <div className="text-xs text-cosmic-white/50">
                      {m.purpose}
                    </div>
                    <div className="text-xs text-cosmic-white/35 mt-1">
                      ⏱ {m.frequency}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Gemstones */}
            <SectionCard title="Recommended Gemstones" accent="#67e8f9">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {analysis.remedies.gemstones.map((g, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl border border-accent-cyan/10 bg-accent-cyan/5 text-center"
                  >
                    <Gem className="w-6 h-6 text-accent-cyan mx-auto mb-2" />
                    <div className="text-sm font-semibold text-cosmic-white mb-1">
                      {g.stone}
                    </div>
                    <div className="text-xs text-cosmic-white/40">
                      Planet: {g.planet}
                    </div>
                    <div className="text-xs text-cosmic-white/50 mt-1">
                      {g.benefit}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Behavioral */}
            <SectionCard title="Behavioral Corrections" accent="#4ade80">
              <ul className="space-y-2">
                {analysis.remedies.behavioral.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-400 mt-0.5 text-xs">✦</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* Donations */}
            <SectionCard title="Charitable Donations (Daan)" accent="#fb923c">
              <ul className="space-y-2">
                {analysis.remedies.donations.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-orange-400 mt-0.5 text-xs">◆</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            {/* Spiritual */}
            <SectionCard title="Spiritual Practices (Sadhana)" accent="#a78bfa">
              <ul className="space-y-2">
                {analysis.remedies.spiritual.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5 text-xs">★</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="relative min-h-screen bg-midnight">
      <StarField />
      <div className="relative z-10">
        {/* Top Bar */}
        <div className="glass sticky top-0 z-40 px-4 sm:px-6 py-4 mx-0 rounded-none border-t-0 border-x-0">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <Link href="/" className="shrink-0">
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-cosmic-white/50 hover:text-royal-gold hover:bg-royal-gold/10 transition-all">
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </Link>
              <div className="min-w-0">
                <h1 className="text-sm font-bold text-cosmic-white flex items-center gap-2 truncate">
                  <Sparkles className="w-4 h-4 text-royal-gold shrink-0" />
                  <span className="truncate">{userData.fullName}&apos;s Destiny Dashboard</span>
                </h1>
                <p className="text-xs text-cosmic-white/35 truncate">
                  {userData.birthDate} • {userData.birthCity}
                  {userData.birthState ? `, ${userData.birthState}` : ""},{" "}
                  {userData.birthCountry}
                </p>
              </div>
            </div>
            <button className="btn-cosmic-outline text-xs py-2 px-4 hidden sm:flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5" />
              Export PDF
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-[72px] z-30 bg-midnight/80 backdrop-blur-md border-b border-glass-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
              {getTabs(analysis.ui).map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`tab-cosmic flex items-center gap-1.5 ${
                      activeTab === tab.id ? "active" : ""
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <AnimatePresence mode="wait">{renderTabContent()}</AnimatePresence>
        </div>
      </div>
    </main>
  );
}
