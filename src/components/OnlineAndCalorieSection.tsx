"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calculator,
  Check,
  Copy,
  Dumbbell,
  Globe,
  Home,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import {
  OnlineTrainingData,
  SponsorData,
  createWhatsAppLink,
} from "@/lib/gymStore";

interface SponsorProps {
  sponsor: SponsorData;
  gymName: string;
  whatsappNumber: string;
}

export function SponsorSection({
  sponsor,
  gymName,
  whatsappNumber,
}: SponsorProps) {
  const [copied, setCopied] = useState(false);
  if (!sponsor.enabled) return null;

  const copyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(sponsor.offerCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="bg-[#0B0B0B] border-y border-white/10 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-[26px] bg-gradient-to-r from-[#141417] via-[#1A1A1E] to-[#111113] border border-white/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {sponsor.logoUrl ? (
              <img
                src={sponsor.logoUrl}
                alt={sponsor.name}
                className="h-12 w-auto max-w-[140px] object-contain"
              />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center shrink-0">
                <Award className="w-7 h-7" />
              </div>
            )}

            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
                <ShieldCheck className="w-3.5 h-3.5 text-white" />
                {sponsor.badge}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                {sponsor.name}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
                {sponsor.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {sponsor.offerCode && (
              <button
                type="button"
                suppressHydrationWarning
                onClick={copyCode}
                className="rounded-full bg-[#0A0A0A] border border-white/20 px-4 py-2.5 text-xs flex items-center gap-2 hover:border-white transition-colors cursor-pointer"
              >
                <span className="text-zinc-400">Code:</span>
                <span className="font-bold tracking-[0.14em] text-white">
                  {sponsor.offerCode}
                </span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-white" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                )}
              </button>
            )}

            <a
              href={createWhatsAppLink(
                whatsappNumber,
                `Hi ${gymName}! I want authentic supplement guidance & member pricing from ${sponsor.name}${sponsor.offerCode ? ` (Code: ${sponsor.offerCode})` : ""}.`
              )}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5"
            >
              Ask About Supplements
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
        {sponsor.offerText && (
          <p className="text-[11px] text-zinc-500 mt-3 px-2">
            {sponsor.offerText}
          </p>
        )}
      </div>
    </section>
  );
}

interface OnlineProps {
  online: OnlineTrainingData;
  gymName: string;
  trainerName: string;
  whatsappNumber: string;
  onSelectOnlinePackage: (pkgName: string) => void;
}

export function OnlineTrainingSection({
  online,
  gymName,
  trainerName,
  whatsappNumber,
  onSelectOnlinePackage,
}: OnlineProps) {
  const [setupMode, setSetupMode] = useState<"gym" | "home">("gym");
  if (!online.enabled) return null;

  return (
    <section
      id="online-training"
      className="bg-[#0B0B0B] py-24 sm:py-32 border-t border-white/5 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Real Gym Trust Anchor */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 mb-5">
              <Globe className="w-3.5 h-3.5 text-white" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-200">
                Online Coaching · Train From Anywhere
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.02]">
              {online.headline}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-4 leading-relaxed max-w-2xl">
              {online.subheadline}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-[#141416] border border-white/15 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                    100% Real Coach Guarantee
                  </p>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    {online.trustLine}
                  </p>
                </div>
              </div>
              <a
                href={createWhatsAppLink(
                  whatsappNumber,
                  `Hi ${gymName}! I'd like to book a Free 15-Min Online Coaching Video Assessment with ${trainerName}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full rounded-full bg-white text-black py-2.5 px-4 text-[11px] font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors"
              >
                <Video className="w-3.5 h-3.5" />
                Book Free 15-Min Video Call
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Setup Preview: Gym Access vs Home / Bodyweight */}
        <div className="rounded-[28px] bg-[#121214] border border-white/12 p-6 sm:p-8 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                How your plan adapts to you
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold mt-1">
                Pick your training environment:
              </h3>
            </div>
            <div className="inline-flex rounded-full bg-[#070707] border border-white/15 p-1">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSetupMode("gym")}
                className={`rounded-full px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  setupMode === "gym"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Dumbbell className="w-3.5 h-3.5" />
                Local Gym
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSetupMode("home")}
                className={`rounded-full px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  setupMode === "home"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                Home / Minimal Gear
              </button>
            </div>
          </div>

          <div className="pt-6 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-sm font-semibold text-white">
                {setupMode === "gym"
                  ? "Training at a gym in your city? We build around the machines & free weights you actually have."
                  : "Busy schedule or no gym nearby? We design progressive calisthenics, resistance-band & dumbbell routines for home."}
              </p>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-zinc-300">
                {(setupMode === "gym"
                  ? [
                      "4 or 5-day Hypertrophy / Strength split tailored to your gym",
                      "Exact sets, reps, rest timers & progressive overload targets",
                      "Send lift clips on WhatsApp anytime for instant form fixes",
                    ]
                  : [
                      "30–45 min efficient fat-burn & strength sessions from your room",
                      "Zero-equipment bodyweight OR adjustable dumbbell progressions",
                      "Video demos + form checks so joints stay 100% safe",
                    ]
                ).map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {online.trustPoints.map((tp) => (
                <div
                  key={tp}
                  className="rounded-2xl bg-[#0A0A0A] border border-white/10 p-4 text-xs text-zinc-300 leading-relaxed flex items-start gap-2.5"
                >
                  <Sparkles className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{tp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Step Clear Process */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {online.steps.map((step) => (
            <div
              key={step.num}
              className="rounded-[24px] bg-[#141416] border border-white/10 p-6 flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <span className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.22em] text-zinc-500">
                STEP {step.num}
              </span>
              <div className="mt-6">
                <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {step.title}
                </h4>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Online Coaching Packages */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {online.packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className={`rounded-[28px] p-7 sm:p-8 border flex flex-col justify-between ${
                pkg.featured
                  ? "bg-white text-black border-white shadow-[0_24px_70px_rgba(255,255,255,0.12)]"
                  : "bg-[#131315] text-white border-white/15"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.2em] ${
                      pkg.featured ? "text-zinc-600" : "text-zinc-400"
                    }`}
                  >
                    {pkg.duration}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] rounded-full px-3 py-1 ${
                      pkg.featured
                        ? "bg-black text-white"
                        : "bg-white/10 text-zinc-300"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">
                  {pkg.name}
                </h3>
                <div className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold mt-2">
                  {pkg.price}
                </div>
                <ul
                  className={`mt-6 pt-5 border-t space-y-2.5 ${
                    pkg.featured ? "border-zinc-200" : "border-white/10"
                  }`}
                >
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          pkg.featured ? "text-black" : "text-white"
                        }`}
                      />
                      <span
                        className={
                          pkg.featured ? "text-zinc-800" : "text-zinc-300"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#trial"
                onClick={() => onSelectOnlinePackage(`${pkg.name} (${pkg.price})`)}
                className={`mt-7 w-full rounded-full py-3 pl-6 pr-2.5 text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-between transition-colors ${
                  pkg.featured
                    ? "bg-black text-white hover:bg-zinc-800"
                    : "bg-white text-black hover:bg-zinc-200"
                }`}
              >
                <span>Start {pkg.name}</span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    pkg.featured
                      ? "bg-white text-black"
                      : "bg-black text-white"
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface CalcProps {
  onSendStatsToCoach: (summary: string, goal: string) => void;
}

export function CalorieCalculatorSection({ onSendStatsToCoach }: CalcProps) {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState(24);
  const [height, setHeight] = useState(173);
  const [weight, setWeight] = useState(72);
  const [goal, setGoal] = useState<"Fat Loss" | "Muscle Gain" | "Maintenance">(
    "Fat Loss"
  );

  const heightM = Math.max(1.2, height / 100);
  const bmi = +(weight / (heightM * heightM)).toFixed(1);
  const bmiLabel =
    bmi < 18.5
      ? "Underweight"
      : bmi < 25
        ? "Healthy"
        : bmi < 30
          ? "Overweight"
          : "High";

  // Mifflin-St Jeor * moderate 1.45 training multiplier
  const bmr =
    gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;
  const maintenance = Math.round(bmr * 1.45);
  const targetCalories =
    goal === "Fat Loss"
      ? Math.max(1300, maintenance - 400)
      : goal === "Muscle Gain"
        ? maintenance + 300
        : maintenance;
  const proteinGrams = Math.round(weight * (goal === "Muscle Gain" ? 1.8 : 1.6));

  return (
    <section className="bg-[#070707] py-20 sm:py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-[30px] bg-[#121214] border border-white/12 p-7 sm:p-11 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Calculator className="w-3.5 h-3.5" /> Free Fitness Tool
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight">
              Calculate Your Daily{" "}
              <span className="text-silver-gradient">Calories &amp; Protein.</span>
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {(["male", "female"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setGender(g)}
                  className={`rounded-2xl py-2.5 text-xs font-bold uppercase tracking-[0.14em] border cursor-pointer ${
                    gender === g
                      ? "bg-white text-black border-white"
                      : "bg-[#0A0A0A] text-zinc-400 border-white/15"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  suppressHydrationWarning
                  min={14}
                  max={80}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value) || 20)}
                  className="w-full rounded-xl bg-[#0A0A0A] border border-white/15 px-3 py-2.5 text-sm font-bold outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  suppressHydrationWarning
                  min={120}
                  max={220}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value) || 170)}
                  className="w-full rounded-xl bg-[#0A0A0A] border border-white/15 px-3 py-2.5 text-sm font-bold outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  suppressHydrationWarning
                  min={35}
                  max={180}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value) || 65)}
                  className="w-full rounded-xl bg-[#0A0A0A] border border-white/15 px-3 py-2.5 text-sm font-bold outline-none focus:border-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(["Fat Loss", "Maintenance", "Muscle Gain"] as const).map((gl) => (
                <button
                  key={gl}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setGoal(gl)}
                  className={`rounded-xl py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] border cursor-pointer ${
                    goal === gl
                      ? "bg-white text-black border-white"
                      : "bg-[#0A0A0A] text-zinc-400 border-white/15"
                  }`}
                >
                  {gl}
                </button>
              ))}
            </div>
          </div>

          {/* Live Calculated Output */}
          <div className="lg:col-span-6 rounded-[24px] bg-[#09090B] border border-white/15 p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl bg-[#141416] p-4 border border-white/10">
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  BMI
                </p>
                <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mt-1">
                  {bmi}
                </p>
                <p className="text-[10px] text-zinc-400 mt-0.5">{bmiLabel}</p>
              </div>
              <div className="rounded-2xl bg-white text-black p-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-600 font-bold">
                  Calories
                </p>
                <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mt-1">
                  {targetCalories}
                </p>
                <p className="text-[10px] text-zinc-600 mt-0.5">kcal / day</p>
              </div>
              <div className="rounded-2xl bg-[#141416] p-4 border border-white/10">
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  Protein
                </p>
                <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mt-1">
                  {proteinGrams}g
                </p>
                <p className="text-[10px] text-zinc-400 mt-0.5">per day</p>
              </div>
            </div>

            <a
              href="#trial"
              onClick={() =>
                onSendStatsToCoach(
                  `My stats: ${weight}kg, ${height}cm, Age ${age} (BMI ${bmi}). Target: ${targetCalories} kcal & ${proteinGrams}g protein/day for ${goal}.`,
                  goal === "Maintenance" ? "Beginners" : goal
                )
              }
              className="w-full rounded-full bg-white text-black py-3.5 px-6 text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors"
            >
              Send My Numbers to Coach &amp; Get Free Plan
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}