"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Calendar,
  Clock,
  MapPin,
  Briefcase,
  Heart,
  Target,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import StarField from "@/components/StarField";
import Navbar from "@/components/Navbar";
import { getTranslations, SUPPORTED_LANGUAGES } from "@/lib/i18n";

interface FormData {
  fullName: string;
  gender: string;
  language: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
  birthState: string;
  birthCountry: string;
  noExactTime: boolean;
  profession: string;
  relationshipStatus: string;
  mainConcern: string;
  spiritualGoals: string;
  careerGoals: string;
}

const initialFormData: FormData = {
  fullName: "",
  gender: "",
  language: "English",
  birthDate: "",
  birthTime: "",
  birthCity: "",
  birthState: "",
  birthCountry: "",
  noExactTime: false,
  profession: "",
  relationshipStatus: "",
  mainConcern: "",
  spiritualGoals: "",
  careerGoals: "",
};

export default function GeneratePage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const t = getTranslations(formData.language);

  const steps = [
    { title: t.stepPersonal, icon: User, desc: t.stepPersonalDesc },
    { title: t.stepBirth, icon: Calendar, desc: t.stepBirthDesc },
    { title: t.stepLocation, icon: MapPin, desc: t.stepLocationDesc },
    { title: t.stepContext, icon: Target, desc: t.stepContextDesc },
  ];

  const update = (key: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const canProceed = () => {
    switch (step) {
      case 0:
        return formData.fullName.trim() && formData.gender;
      case 1:
        return formData.birthDate && (formData.birthTime || formData.noExactTime);
      case 2:
        return formData.birthCity.trim() && formData.birthCountry.trim();
      case 3:
        return true; // Optional step
      default:
        return false;
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Generation failed. Please try again.");
      }

      const data = await res.json();
      // Store analysis data in sessionStorage
      sessionStorage.setItem("cosmicAnalysis", JSON.stringify(data));
      sessionStorage.setItem("cosmicUserData", JSON.stringify(formData));
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsGenerating(false);
    }
  };

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <main className="relative min-h-screen bg-midnight">
      <StarField />
      <Navbar />
      <div className="relative z-10 pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">
              <span className="text-gold-gradient">{t.generateTitle}</span>{" "}
              <span className="text-cosmic-white">Your Cosmic Blueprint</span>
            </h1>
            <p className="text-sm text-cosmic-white/45">
              {t.generateSubtitle}
            </p>
          </motion.div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-2 ${
                      i <= step ? "text-royal-gold" : "text-cosmic-white/25"
                    } transition-colors duration-300`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border transition-all duration-300 ${
                        i <= step
                          ? "border-royal-gold/50 bg-royal-gold/10"
                          : "border-cosmic-white/15 bg-transparent"
                      } ${i === step ? "animate-pulse-glow" : ""}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="hidden sm:block text-xs font-medium">
                      {s.title}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="progress-cosmic">
              <div
                className="progress-cosmic-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Form Steps */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card p-6 sm:p-8"
            >
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-cosmic-white mb-1">
                  {steps[step].title}
                </h2>
                <p className="text-sm text-cosmic-white/40">
                  {steps[step].desc}
                </p>
              </div>

              {step === 0 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      {t.fullName} <span className="text-royal-gold">*</span>
                    </label>
                    <input
                      type="text"
                      className="input-cosmic"
                      placeholder={t.fullName}
                      value={formData.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      {t.gender} <span className="text-royal-gold">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: "Male", label: t.male },
                        { value: "Female", label: t.female },
                        { value: "Other", label: t.other },
                      ].map((g) => (
                        <button
                          key={g.value}
                          onClick={() => update("gender", g.value)}
                          className={`py-3 rounded-xl text-sm font-medium transition-all border ${
                            formData.gender === g.value
                              ? "border-royal-gold/50 bg-royal-gold/10 text-royal-gold"
                              : "border-glass-border bg-transparent text-cosmic-white/50 hover:border-royal-gold/30"
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      {t.preferredLanguage} <span className="text-royal-gold">*</span>
                    </label>
                    <select
                      className="input-cosmic appearance-none cursor-pointer"
                      value={formData.language}
                      onChange={(e) => update("language", e.target.value)}
                    >
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <option key={lang.code} value={lang.code} className="bg-midnight text-cosmic-white">
                          {lang.nativeName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      <Calendar className="inline w-4 h-4 mr-1.5 text-royal-gold/70" />
                      {t.birthDate} <span className="text-royal-gold">*</span>
                    </label>
                    <input
                      type="date"
                      className="input-cosmic"
                      value={formData.birthDate}
                      onChange={(e) => update("birthDate", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      <Clock className="inline w-4 h-4 mr-1.5 text-royal-gold/70" />
                      {t.birthTime}{" "}
                      {!formData.noExactTime && (
                        <span className="text-royal-gold">*</span>
                      )}
                    </label>
                    <input
                      type="time"
                      className="input-cosmic"
                      value={formData.birthTime}
                      onChange={(e) => update("birthTime", e.target.value)}
                      disabled={formData.noExactTime}
                    />
                    <label className="flex items-center gap-2 mt-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.noExactTime}
                        onChange={(e) =>
                          update("noExactTime", e.target.checked)
                        }
                        className="w-4 h-4 rounded border-glass-border bg-transparent accent-royal-gold"
                      />
                      <span className="text-xs text-cosmic-white/40 group-hover:text-cosmic-white/60 transition-colors">
                        {t.noExactTime}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      <MapPin className="inline w-4 h-4 mr-1.5 text-royal-gold/70" />
                      {t.birthCity} <span className="text-royal-gold">*</span>
                    </label>
                    <input
                      type="text"
                      className="input-cosmic"
                      placeholder="e.g. Mumbai"
                      value={formData.birthCity}
                      onChange={(e) => update("birthCity", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      {t.stateProvince}
                    </label>
                    <input
                      type="text"
                      className="input-cosmic"
                      placeholder="e.g. Maharashtra"
                      value={formData.birthState}
                      onChange={(e) => update("birthState", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      {t.country} <span className="text-royal-gold">*</span>
                    </label>
                    <input
                      type="text"
                      className="input-cosmic"
                      placeholder="e.g. India"
                      value={formData.birthCountry}
                      onChange={(e) => update("birthCountry", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <p className="text-xs text-cosmic-white/35 -mt-2 mb-3">
                    {t.optionalFields}
                  </p>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      <Briefcase className="inline w-4 h-4 mr-1.5 text-royal-gold/70" />
                      {t.profession}
                    </label>
                    <input
                      type="text"
                      className="input-cosmic"
                      placeholder="e.g. Software Engineer"
                      value={formData.profession}
                      onChange={(e) => update("profession", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      <Heart className="inline w-4 h-4 mr-1.5 text-royal-gold/70" />
                      {t.relationshipStatus}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { value: "Single", label: t.single },
                        { value: "In Relationship", label: t.inRelationship },
                        { value: "Married", label: t.married },
                        { value: "Other", label: t.otherStatus },
                      ].map(
                        (s) => (
                          <button
                            key={s.value}
                            onClick={() => update("relationshipStatus", s.value)}
                            className={`py-2.5 rounded-lg text-xs font-medium transition-all border ${
                              formData.relationshipStatus === s.value
                                ? "border-royal-gold/50 bg-royal-gold/10 text-royal-gold"
                                : "border-glass-border bg-transparent text-cosmic-white/50 hover:border-royal-gold/30"
                            }`}
                          >
                            {s.label}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                      {t.mainConcern}
                    </label>
                    <textarea
                      className="input-cosmic min-h-[80px] resize-none"
                      placeholder={t.mainConcernPlaceholder}
                      value={formData.mainConcern}
                      onChange={(e) => update("mainConcern", e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                        {t.spiritualGoals}
                      </label>
                      <input
                        type="text"
                        className="input-cosmic"
                        placeholder="e.g. Inner peace, Meditation"
                        value={formData.spiritualGoals}
                        onChange={(e) =>
                          update("spiritualGoals", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-cosmic-white/70 mb-2">
                        {t.careerGoals}
                      </label>
                      <input
                        type="text"
                        className="input-cosmic"
                        placeholder="e.g. Leadership, Entrepreneurship"
                        value={formData.careerGoals}
                        onChange={(e) => update("careerGoals", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between mt-6 gap-3">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="btn-cosmic-outline text-sm py-2.5 px-5 flex items-center justify-center sm:justify-start gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </button>

            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="btn-cosmic text-sm py-3 px-6 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t.continueBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !canProceed()}
                className="btn-cosmic text-sm py-3 px-4 sm:px-8 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed text-center whitespace-normal leading-tight"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>{t.generatingBlueprint}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>{t.generateDestiny}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
