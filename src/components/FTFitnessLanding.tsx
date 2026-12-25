"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Plus,
  Send,
  Star,
  X,
  Maximize2 ,
} from "lucide-react";
import { GoogleIcon, InstagramIcon } from "@/components/Icons";
import SmoothScroll from "@/components/SmoothScroll";
import {
  FloatingScrollProp,
  Kettlebell3D,
  ShakerBottle3D,
  SteelDumbbell3D,
  TwinDumbbells3D,
  WeightPlate3D,
} from "@/components/Gym3DProps";
import {
  DEFAULT_GYM_DATA,
  GymSiteData,
  addLead,
  addSubscriber,
  createWhatsAppLink,
  loadGymData,
  subscribeGymData,
} from "@/lib/gymStore";
import CoachCardDeck from "@/components/CoachCardDeck";

const EASE = [0.22, 1, 0.36, 1] as const;
const TRANSFORM_INTERVAL_MS = 7500; // 7.5 seconds auto-advance

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value >= 2000 ? 2000 : 0);

  useEffect(() => {
    if (!inView) return;
    const start = value >= 2000 ? 2000 : 0;
    const duration = 1250;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + (value - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.78, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-3.5 h-3.5 ${
            n <= Math.round(rating)
              ? "fill-white text-white"
              : "text-zinc-700"
          }`}
        />
      ))}
    </div>
  );
}

function BrandLogo({ name, logoUrl }: { name: string; logoUrl: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href="#"
      className="flex items-center gap-2.5 group font-[family-name:var(--font-display)]"
    >
      {logoUrl && !imgFailed ? (
        <img
          src={logoUrl}
          alt={name}
          onError={() => setImgFailed(true)}
          className="h-9 w-auto object-contain"
        />
      ) : (
        <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs tracking-tighter transition-transform duration-300 group-hover:scale-105">
          FT
        </div>
      )}
      <span className="text-sm sm:text-base font-bold tracking-[0.14em] text-white">
        {name}
      </span>
    </a>
  );
}

function renderProgram3DProp(index: number) {
  const propsList = [
    <SteelDumbbell3D key="d" className="w-36 h-36 sm:w-52 sm:h-52" />,
    <ShakerBottle3D key="s" className="w-32 h-40 sm:w-44 sm:h-56" />,
    <Kettlebell3D key="k" className="w-32 h-36 sm:w-44 sm:h-48" />,
    <WeightPlate3D key="w" className="w-32 h-32 sm:w-44 sm:h-44" />,
  ];
  return propsList[index % propsList.length];
}

export default function FTFitnessLanding() {
  const [data, setData] = useState<GymSiteData>(DEFAULT_GYM_DATA);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  // Interactive sections
  const [trainerIdx, setTrainerIdx] = useState(0);
  const [trainerBioOpen, setTrainerBioOpen] = useState(false);
  const [transformIdx, setTransformIdx] = useState(0);
  const [transformPaused, setTransformPaused] = useState(false);
  const [billingMode, setBillingMode] = useState<"monthly" | "yearly">(
    "yearly"
  );
  const [openFaq, setOpenFaq] = useState<string>("f1");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeReel, setActiveReel] = useState<{
    title: string;
    url: string;
    thumb: string;
  } | null>(null);

  // Trial Form
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadGoal, setLeadGoal] = useState("Muscle Gain");
  const [leadBatch, setLeadBatch] = useState<"Morning" | "Evening">("Evening");
  const [leadMsg, setLeadMsg] = useState("");
  const [leadDone, setLeadDone] = useState(false);

  // Newsletter
  const [subValue, setSubValue] = useState("");
  const [subDone, setSubDone] = useState(false);

  useEffect(() => {
    setData(loadGymData());
    return subscribeGymData(setData);
  }, []);

  const {
    config,
    trainerCards,
    trainerName,
    stats,
    transformations,
    programs,
    plans,
    journeySteps,
    faqs,
    videoReels,
    gallery,
    reviews,
  } = data;

  // Owner photo used in FAQ & Journey Card 4 (always matches your real gym owner!)
  const ownerPhoto = trainerCards[0]?.image || config.faqImage;

  // Global damped scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Hero scroll parallax
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 90, damping: 24 });
  const heroImgY = useTransform(smoothHero, [0, 1], ["0%", "20%"]);
  const heroImgScale = useTransform(smoothHero, [0, 1], [1.02, 1.15]);
  const heroTextY = useTransform(smoothHero, [0, 1], ["0%", "26%"]);
  const heroOpacity = useTransform(smoothHero, [0, 0.78], [1, 0]);

  // FAQ owner parallax
  const faqRef = useRef<HTMLElement>(null);
  const { scrollYProgress: faqScroll } = useScroll({
    target: faqRef,
    offset: ["start end", "end start"],
  });
  const smoothFaq = useSpring(faqScroll, { stiffness: 80, damping: 24 });
  const ownerY = useTransform(smoothFaq, [0, 1], [40, -35]);

  const safeTrainerIdx =
    trainerCards.length > 0 ? trainerIdx % trainerCards.length : 0;
  const safeTransformIdx =
    transformations.length > 0 ? transformIdx % transformations.length : 0;

  // AUTO-ADVANCE Before/After every 7.5 seconds (pauses on hover/touch!)
  useEffect(() => {
    if (transformations.length <= 1 || transformPaused) return;
    const id = window.setInterval(() => {
      setTransformIdx((prev) => (prev + 1) % transformations.length);
    }, TRANSFORM_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [transformations.length, transformPaused, safeTransformIdx]);

  const nextTrainer = () => {
    setTrainerBioOpen(false);
    setTrainerIdx((i) => (i + 1) % trainerCards.length);
  };
  const prevTrainer = () => {
    setTrainerBioOpen(false);
    setTrainerIdx((i) => (i - 1 + trainerCards.length) % trainerCards.length);
  };

  const nextTransform = () =>
    setTransformIdx((i) => (i + 1) % transformations.length);
  const prevTransform = () =>
    setTransformIdx(
      (i) => (i - 1 + transformations.length) % transformations.length
    );

  // Close menu with Escape key
  useEffect(() => {
    if (!menuOpen && lightboxIdx === null && !activeReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLightboxIdx(null);
        setActiveReel(null);
      }
      if (lightboxIdx !== null) {
        if (e.key === "ArrowRight")
          setLightboxIdx((i) => (i === null ? null : (i + 1) % gallery.length));
        if (e.key === "ArrowLeft")
          setLightboxIdx((i) =>
            i === null ? null : (i - 1 + gallery.length) % gallery.length
          );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, lightboxIdx, activeReel, gallery.length]);

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;
    addLead({
      name: leadName.trim(),
      phone: leadPhone.trim(),
      goal: leadGoal,
      batch: leadBatch,
      message: leadMsg.trim(),
    });
    setLeadDone(true);
    setData(loadGymData());
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subValue.trim()) return;
    addSubscriber(subValue);
    setSubDone(true);
    setSubValue("");
  };

  const floatingMenuLinks = [
    { label: "About Us", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Our Prices", href: "#plans" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#visit" },
    { label: "Get Started", href: "#trial", highlight: true },
  ];

  return (
    <div className="min-h-screen bg-[#070707] text-white">
      {/* Heavy Weighted Lenis Scroll Physics */}
      <SmoothScroll />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-[70]"
      />

      {/* ==================== HEADER + EXACT FITFLOW CORNER GLASS MENU ==================== */}
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        {config.promoEnabled && config.promoText && (
          <a
            href="#trial"
            className="pointer-events-auto block bg-white text-black text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-center py-2 px-4 hover:bg-zinc-200 transition-colors"
          >
            {config.promoText}
          </a>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 flex items-start justify-between">
          {/* Top-Left Logo Pill */}
          <div className="pointer-events-auto bg-black/50 backdrop-blur-xl border border-white/10 rounded-full pl-2 pr-4 py-1.5 shadow-xl">
            <BrandLogo name={config.name} logoUrl={config.logoUrl} />
          </div>

          {/* Top-Right Morphing Corner Glass Menu Card */}
          <div className="pointer-events-auto relative">
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.76, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.82, y: -8 }}
                  transition={{
                    type: "spring",
                    stiffness: 290,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{ transformOrigin: "top right" }}
                  className="absolute -top-3 -right-3 w-[280px] sm:w-[310px] rounded-[30px] bg-[#131417]/82 backdrop-blur-2xl border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.8)] pt-20 pb-7 px-7"
                >
                  <nav className="flex flex-col space-y-1.5">
                    {floatingMenuLinks.map((item, idx) => {
                      const isHovered = hoveredMenu === item.label;
                      return (
                        <motion.a
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          onMouseEnter={() => setHoveredMenu(item.label)}
                          onMouseLeave={() => setHoveredMenu(null)}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.06 + idx * 0.035,
                            duration: 0.35,
                            ease: EASE,
                          }}
                          className={`group flex items-center py-1.5 font-[family-name:var(--font-display)] text-[22px] font-semibold tracking-tight transition-colors ${
                            item.highlight
                              ? "text-white pt-3 mt-1 border-t border-white/10"
                              : "text-zinc-200 hover:text-white"
                          }`}
                        >
                          {/* Sliding bullet dot indicator matching clip 1! */}
                          <motion.span
                            animate={{
                              width: isHovered ? 14 : 0,
                              opacity: isHovered ? 1 : 0,
                              scale: isHovered ? 1 : 0.4,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 28,
                            }}
                            className="inline-flex items-center overflow-hidden shrink-0"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.highlight ? "bg-white shadow-[0_0_8px_#fff]" : "bg-zinc-200"
                              }`}
                            />
                          </motion.span>
                          <span
                            className={
                              item.highlight
                                ? "text-silver-gradient"
                                : "transition-opacity"
                            }
                          >
                            {item.label}
                          </span>
                        </motion.a>
                      );
                    })}
                  </nav>

                  {/* Quick Owner Admin shortcut inside menu card */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[11px]">
                    <Link
                      href="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="text-zinc-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Owner Admin
                    </Link>
                    <a
                      href={config.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      IG
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* The persistent glowing pill button that morphs MENU <-> CLOSE */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setMenuOpen((o) => !o)}
              className={`relative z-20 rounded-full px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] cursor-pointer transition-all duration-300 ${
                menuOpen
                  ? "bg-white text-black shadow-[0_0_28px_rgba(255,255,255,0.4)]"
                  : "bg-white text-black shadow-[0_0_26px_rgba(255,255,255,0.28)] hover:shadow-[0_0_34px_rgba(255,255,255,0.48)]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "menu"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="block"
                >
                  {menuOpen ? "CLOSE" : "MENU"}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Backdrop click-away when menu card is open */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <main>
        {/* ==================== 1. FULL-BLEED FITFLOW HERO ==================== */}
        <section
          ref={heroRef}
          className="relative min-h-[100svh] w-full flex items-end overflow-hidden bg-[#070707]"
        >
          <motion.div
            style={{ y: heroImgY, scale: heroImgScale }}
            className="absolute inset-0 z-0"
          >
            <img
              src={config.heroImage}
              alt={`${config.name} — Best Gym in Borgaon Road Nagpur`}
              fetchPriority="high"
              className="w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.46]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/35 to-[#070707]/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/85 via-transparent to-transparent" />
            <div className="absolute inset-0 noise-dots opacity-40" />
          </motion.div>

          <motion.div
            style={{ y: heroTextY, opacity: heroOpacity }}
            className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-32 pb-12 sm:pb-16"
          >
            <motion.a
              href="#reviews"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 mb-6 text-xs text-zinc-200 hover:bg-white/15 transition-colors"
            >
              <span className="font-semibold text-white">
                {config.overallRating.toFixed(1)} out of 5
              </span>
              <Star className="w-3.5 h-3.5 fill-white text-white" />
              <span className="inline-flex items-center gap-1 text-zinc-300">
                <GoogleIcon className="w-3.5 h-3.5" />
                Reviews
              </span>
            </motion.a>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <h1 className="font-[family-name:var(--font-display)] font-bold tracking-[-0.04em] leading-[0.94] text-[clamp(3.3rem,10vw,7.8rem)]">
                {[config.heroLine1, config.heroLine2, config.heroLine3].map(
                  (line, i) => (
                    <span key={i} className="block overflow-hidden">
                      <motion.span
                        initial={{ y: "105%" }}
                        animate={{ y: 0 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.08 + i * 0.12,
                          ease: EASE,
                        }}
                        className={`block ${
                          i === 1 ? "text-silver-gradient" : "text-white"
                        }`}
                      >
                        {line}
                      </motion.span>
                    </span>
                  )
                )}
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.78, delay: 0.5, ease: EASE }}
                className="max-w-sm lg:pb-3"
              >
                <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed mb-6">
                  {config.heroSubtitle}
                </p>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  href="#trial"
                  className="inline-flex items-center gap-4 rounded-full bg-white text-black pl-6 pr-2 py-2 text-xs font-bold uppercase tracking-[0.14em] hover:bg-zinc-200 transition-colors shadow-[0_0_32px_rgba(255,255,255,0.2)]"
                >
                  <span>Start Your Journey</span>
                  <span className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* ==================== 2. ABOUT + 3D TRAINER CARD STACK ==================== */}
        <section
          id="about"
          className="relative bg-[#0B0B0B] pt-24 sm:pt-32 pb-20 sm:pb-28 border-t border-white/5 overflow-x-clip"
        >
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">
                About Us
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[1.03]">
                Your Fitness,{" "}
                <span className="text-silver-gradient">Your Space.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mx-auto">
                At <strong className="text-white">{config.name}</strong> on
                Borgaon Road, Nagpur, fitness is more than moving weight—it&apos;s
                clean focus, real coaching, and a dark-monochrome environment
                built so you genuinely look forward to every workout.
              </p>
            </Reveal>
          </div>

          {/* 3D Stacked Single-Trainer Card Deck */}
          <CoachCardDeck trainerName={trainerName} cards={trainerCards} />

          <p className="text-center text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-2">
            Swipe card or tap + to read coach bio
          </p>

          {/* Giant Stats Row */}
          <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-20 sm:mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 text-center border-t border-white/10 pt-14">
              {stats.map((st, idx) => (
                <Reveal key={st.id} delay={idx * 0.1}>
                  <div className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-silver-gradient">
                    <AnimatedCounter value={st.value} suffix={st.suffix} />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-400 mt-2">
                    {st.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 3. REAL PEOPLE. REAL RESULTS. (AUTO 7.5s!) ==================== */}
        <section
          id="results"
          className="bg-[#111111] py-24 sm:py-32 border-t border-white/5"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-4">
                <Reveal>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500 mb-3">
                    Transformations
                  </p>
                  <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.03]">
                    Real People.
                    <span className="block text-silver-gradient">
                      Real Results.
                    </span>
                  </h2>
                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                    Auto-advances every 7.5 seconds—hover, tap, or swipe to
                    inspect any client transformation up close.
                  </p>
                  <p className="mt-4 text-[11px] text-zinc-500">
                    *Replace sample photos with real consenting FT Fitness
                    members inside{" "}
                    <Link href="/admin" className="underline text-zinc-300">
                      /admin
                    </Link>
                    .
                  </p>
                </Reveal>
              </div>

              <div
                className="lg:col-span-8"
                onMouseEnter={() => setTransformPaused(true)}
                onMouseLeave={() => setTransformPaused(false)}
                onTouchStart={() => setTransformPaused(true)}
                onTouchEnd={() => setTransformPaused(false)}
              >
                <div className="relative rounded-[28px] overflow-hidden border border-white/12 bg-[#181818] shadow-2xl">
                  <AnimatePresence mode="wait">
                    {transformations[safeTransformIdx] && (
                      <motion.div
                        key={transformations[safeTransformIdx].id}
                        initial={{ opacity: 0, x: 48 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -48 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        style={{ touchAction: "pan-y" }}
                        onDragEnd={(_, info) => {
                          if (info.offset.x < -55) nextTransform();
                          else if (info.offset.x > 55) prevTransform();
                        }}
                        className="cursor-grab active:cursor-grabbing"
                      >
                        <div className="grid grid-cols-2 divide-x divide-black">
                          <div className="relative aspect-[4/5] sm:aspect-[4/4]">
                            <img
                              src={
                                transformations[safeTransformIdx].beforeImage
                              }
                              alt="Before transformation"
                              loading="lazy"
                              draggable={false}
                              className="w-full h-full object-cover grayscale brightness-75"
                            />
                            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 rounded-full bg-black/70 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                              Before
                            </span>
                          </div>
                          <div className="relative aspect-[4/5] sm:aspect-[4/4]">
                            <img
                              src={transformations[safeTransformIdx].afterImage}
                              alt="After transformation"
                              loading="lazy"
                              draggable={false}
                              className="w-full h-full object-cover grayscale contrast-125"
                            />
                            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 rounded-full bg-white text-black px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                              After
                            </span>
                          </div>
                        </div>

                        <div className="bg-[#0A0A0A]/95 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
                          <div>
                            <p className="font-[family-name:var(--font-display)] font-bold text-base">
                              {transformations[safeTransformIdx].name}
                            </p>
                            <p className="text-xs text-zinc-400">
                              {transformations[safeTransformIdx].result}
                            </p>
                          </div>
                          <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-300">
                            {transformations[safeTransformIdx].duration}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={prevTransform}
                    aria-label="Previous result"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTransform}
                    aria-label="Next result"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Dots Pill with live 7.5s Progress Fill */}
                <div className="flex justify-center mt-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2.5">
                    {transformations.map((t, idx) => {
                      const isActive = idx === safeTransformIdx;
                      return (
                        <button
                          key={t.id}
                          aria-label={`View transformation ${idx + 1}`}
                          onClick={() => setTransformIdx(idx)}
                          className={`relative h-2 rounded-full overflow-hidden transition-all cursor-pointer ${
                            isActive
                              ? "w-10 bg-zinc-700"
                              : "w-2 bg-zinc-600 hover:bg-zinc-400"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              key={`${safeTransformIdx}-${transformPaused}`}
                              initial={{ width: "0%" }}
                              animate={{
                                width: transformPaused ? "30%" : "100%",
                              }}
                              transition={{
                                duration: transformPaused
                                  ? 0.2
                                  : TRANSFORM_INTERVAL_MS / 1000,
                                ease: "linear",
                              }}
                              className="absolute inset-y-0 left-0 bg-white rounded-full"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 4. YOUR GOALS. YOUR PLAN. (OVERFLOWING 3D FLOATING ICONS!) ==================== */}
        <section
          id="programs"
          className="bg-[#070707] py-24 sm:py-32 border-t border-white/5 overflow-x-clip"
        >
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-20">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">
                Training Programs
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.03em]">
                Your Goals.{" "}
                <span className="text-silver-gradient">Your Plan.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400">
                Fitness isn&apos;t one-size-fits-all. Structured training built
                for every level on Borgaon Road, Nagpur.
              </p>
            </Reveal>

            <div className="space-y-12 sm:space-y-16">
              {programs.map((program, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <Reveal key={program.id} delay={0.04}>
                    {/* Outer wrapper uses overflow-visible so the 3D prop pops OUT! */}
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="group relative rounded-[32px] bg-[#131315] border border-white/10 hover:border-white/25 transition-colors"
                    >
                      {/* Inner background glow layer (clipped safely) */}
                      <div className="pointer-events-none absolute inset-0 rounded-[32px] overflow-hidden">
                        <div
                          className={`absolute -bottom-24 ${
                            isEven ? "-right-20" : "-left-20"
                          } w-72 h-72 rounded-full bg-white/[0.06] blur-3xl`}
                        />
                        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                      </div>

                      {/* Top-right diagonal arrow */}
                      <a
                        href={createWhatsAppLink(
                          config.whatsappNumber,
                          `Hi ${config.name}! Tell me more about ${program.title}`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Ask about ${program.title}`}
                        className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full border border-white/15 bg-black/40 flex items-center justify-center text-zinc-300 group-hover:bg-white group-hover:text-black transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      {/* Floating Overflowing 3D Monochrome Object! */}
                      <FloatingScrollProp
                        scrollYRange={isEven ? [-38, 34] : [34, -38]}
                        rotateRange={isEven ? [-12, 12] : [12, -12]}
                        className={`hidden sm:block absolute z-30 top-1/2 -translate-y-1/2 ${
                          isEven ? "-right-10 md:-right-16" : "-left-10 md:-left-16"
                        }`}
                      >
                        {renderProgram3DProp(idx)}
                      </FloatingScrollProp>

                      {/* Card Content */}
                      <div
                        className={`relative z-10 p-7 sm:p-12 md:p-14 ${
                          isEven ? "sm:pr-44 md:pr-56" : "sm:pl-44 md:pl-56"
                        }`}
                      >
                        <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                          {program.id} · {program.subtitle}
                        </span>
                        <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight mt-2">
                          {program.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed mt-3 max-w-lg">
                          {program.description}
                        </p>
                        <ul className="mt-6 space-y-2.5">
                          {program.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-3 text-sm text-zinc-200"
                            >
                              <span className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3 text-white" />
                              </span>
                              {h}
                            </li>
                          ))}
                        </ul>

                        {/* Compact mobile floating icon */}
                        {/* Crisp floating 3D icon on mobile */}
                        <div className="sm:hidden mt-6 -mb-4 flex justify-end">
                             <motion.div
                                 animate={{ y: [0, -6, 0] }}
                                 transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                                 className="drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)]"
                          >
                             {renderProgram3DProp(idx)}
                             </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>

            {/* Transition CTA */}
            <Reveal className="text-center mt-24">
              <p className="text-sm sm:text-base font-medium text-zinc-400">
                No matter your fitness level, we have a program
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-silver-gradient mt-2">
                Designed for you.
              </h3>
              <a
                href="#trial"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-white text-black pl-6 pr-2 py-2 text-xs font-bold uppercase tracking-[0.14em] hover:bg-zinc-200 transition-colors"
              >
                <span>Get Started</span>
                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            </Reveal>
          </div>
        </section>

        {/* ==================== 5. EDITORIAL BANNER + GALLERY ==================== */}
        <section className="relative h-[50vh] sm:h-[60vh] min-h-[360px] overflow-hidden flex items-end bg-black border-y border-white/10">
          <img
            src={config.editorialImage}
            alt="Stronger Every Day at FT Fitness Nagpur"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-[0.45]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-12 sm:pb-16">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.26em] text-zinc-400 mb-2">
                Inside FT Fitness · Borgaon Road
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.03em]">
                Stronger Every Day.
              </h2>
              <p className="text-sm text-zinc-300 max-w-md mt-3">
                Push past limits, sharpen your form, and build real discipline
                in a gym designed around clarity.
              </p>
              <a
                href="#gallery"
                className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold uppercase tracking-[0.2em] border-b border-white pb-1 hover:text-zinc-300"
              >
                Tour The Photos <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Reveal>
          </div>
        </section>

       <section
          id="gallery"
          className="bg-[#0B0B0B] py-24 sm:py-32 border-t border-white/5 overflow-x-clip"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            {/* Upgraded Editorial Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 rounded-full bg-white/5 border border-white/10 px-3.5 py-1.5 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-300">
                    The Floor · {String(gallery.length).padStart(2, "0")} Photos
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.02]">
                  White. Grey.{" "}
                  <span className="text-silver-gradient">Black.</span>
                </h2>
                <p className="text-sm text-zinc-400 mt-3 max-w-md">
                  Every corner built for focus—tap any photo to open the
                  full-screen viewer.
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-black px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 self-start sm:self-auto"
                >
                  <InstagramIcon className="w-4 h-4" />
                  {config.instagramHandle}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </Reveal>
            </div>

            {/* Zero-Gap Symmetrical Bento Grid with Spotlight Hover */}
            <div className="group/gallery grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-flow-dense auto-rows-[230px] sm:auto-rows-[240px] lg:auto-rows-[255px] gap-4">
              {gallery.map((photo, idx) => {
                // Guarantees a mathematically full 4-column bento with ZERO empty space for 6 photos!
                // Row 1-2: [0][0][1][2] / [0][0][3][3]
                // Row 3:   [4][4][5][5]
                let spanClass = "";
                if (gallery.length === 6) {
                  if (idx === 0)
                    spanClass = "sm:col-span-2 md:col-span-2 md:row-span-2";
                  else if (idx === 3)
                    spanClass = "sm:col-span-2 md:col-span-2";
                  else if (idx === 4 || idx === 5)
                    spanClass = "sm:col-span-1 md:col-span-2";
                } else {
                  spanClass =
                    photo.size === "large"
                      ? "sm:col-span-2 md:col-span-2 md:row-span-2"
                      : photo.size === "wide"
                        ? "sm:col-span-2 md:col-span-2"
                        : "";
                }

                const isHeroTile =
                  (gallery.length === 6 && idx === 0) ||
                  photo.size === "large";

                return (
                  <motion.button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    initial={{ opacity: 0, y: 26, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.055,
                      ease: EASE,
                    }}
                    className={`group/card relative rounded-[26px] overflow-hidden border border-white/10 hover:border-white/35 bg-[#121214] text-left cursor-pointer transition-all duration-500 md:group-hover/gallery:opacity-65 md:hover:!opacity-100 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] ${spanClass}`}
                  >
                    {/* Unified moody monochrome grade across bright & dark photos */}
                    <img
                      src={photo.src}
                      alt={`${photo.title} — ${config.name} Nagpur`}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale contrast-[1.18] brightness-[0.78] group-hover/card:brightness-[0.98] group-hover/card:scale-[1.06] transition-all duration-700 ease-out"
                    />

                    {/* Soft top & rich bottom scrim for guaranteed contrast */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/88" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />

                    {/* Top Floating Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 font-[family-name:var(--font-display)] text-[10px] font-bold tracking-[0.2em] text-zinc-200">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center opacity-0 scale-75 group-hover/card:opacity-100 group-hover/card:scale-100 transition-all duration-300 shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Bottom Caption */}
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 transition-transform duration-300 group-hover/card:-translate-y-0.5">
                      <h3
                        className={`font-[family-name:var(--font-display)] font-bold tracking-tight leading-tight text-white ${
                          isHeroTile
                            ? "text-2xl sm:text-3xl"
                            : "text-lg sm:text-xl"
                        }`}
                      >
                        {photo.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-zinc-300 mt-1 line-clamp-1">
                        {photo.caption}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Subtle Bottom Strip */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 border-t border-white/10 pt-5">
              <span>
                Click any tile to inspect full-screen · Swipe or use arrow keys
              </span>
              <Link
                href="/admin"
                className="text-zinc-300 hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                Upload real gym photos in Admin
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ==================== 6. PRICING WITH BILLING TOGGLE ==================== */}
        <section
          id="plans"
          className="bg-[#070707] py-24 sm:py-32 border-t border-white/5"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-3">
                Memberships
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.03em]">
                Choose the Plan That{" "}
                <span className="text-silver-gradient">Moves You Forward</span>
              </h2>

              <div className="mt-8 inline-flex items-center gap-4">
                <button
                  onClick={() => setBillingMode("monthly")}
                  className={`text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    billingMode === "monthly" ? "text-white" : "text-zinc-500"
                  }`}
                >
                  Short-Term
                </button>
                <button
                  onClick={() =>
                    setBillingMode((m) =>
                      m === "monthly" ? "yearly" : "monthly"
                    )
                  }
                  aria-label="Toggle billing duration"
                  className="relative w-14 h-8 rounded-full bg-white/15 border border-white/25 p-1 cursor-pointer"
                >
                  <motion.div
                    layout
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 30,
                    }}
                    className={`w-6 h-6 rounded-full bg-white ${
                      billingMode === "yearly" ? "ml-auto" : "ml-0"
                    }`}
                  />
                </button>
                <button
                  onClick={() => setBillingMode("yearly")}
                  className={`text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    billingMode === "yearly" ? "text-white" : "text-zinc-500"
                  }`}
                >
                  Long-Term Value
                </button>
              </div>
              <p className="text-xs text-zinc-400 mt-3">
                Switch to Long-Term Value to save up to 44% per month.
              </p>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-6 items-stretch">
              {plans.map((plan, idx) => {
                const shownPrice =
                  billingMode === "monthly"
                    ? plan.monthlyPrice
                    : plan.yearlyPrice;
                const shownSub =
                  billingMode === "monthly" ? plan.monthlySub : plan.yearlySub;
                return (
                  <Reveal key={plan.id} delay={idx * 0.08}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={`h-full rounded-[30px] p-8 flex flex-col justify-between border transition-all ${
                        plan.featured
                          ? "bg-white text-black border-white shadow-[0_24px_80px_rgba(255,255,255,0.12)]"
                          : "bg-[#121212] text-white border-white/12 hover:border-white/35"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span
                            className={`text-xs font-bold uppercase tracking-[0.2em] ${
                              plan.featured ? "text-zinc-600" : "text-zinc-400"
                            }`}
                          >
                            {plan.name}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-[0.16em] rounded-full px-3 py-1 ${
                              plan.featured
                                ? "bg-black text-white"
                                : "bg-white/10 text-zinc-300"
                            }`}
                          >
                            {plan.tag}
                          </span>
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${plan.id}-${billingMode}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight">
                              {shownPrice}
                            </div>
                            <p
                              className={`text-xs mt-1.5 ${
                                plan.featured
                                  ? "text-zinc-600"
                                  : "text-zinc-400"
                              }`}
                            >
                              {shownSub}
                            </p>
                          </motion.div>
                        </AnimatePresence>

                        <p
                          className={`text-sm mt-5 leading-relaxed ${
                            plan.featured ? "text-zinc-700" : "text-zinc-400"
                          }`}
                        >
                          {plan.description}
                        </p>

                        <ul
                          className={`mt-7 pt-6 border-t space-y-3 ${
                            plan.featured
                              ? "border-zinc-200"
                              : "border-white/10"
                          }`}
                        >
                          {plan.features.map((f) => (
                            <li
                              key={f}
                              className="flex items-start gap-2.5 text-sm"
                            >
                              <Check
                                className={`w-4 h-4 mt-0.5 shrink-0 ${
                                  plan.featured ? "text-black" : "text-white"
                                }`}
                              />
                              <span
                                className={
                                  plan.featured
                                    ? "text-zinc-800"
                                    : "text-zinc-300"
                                }
                              >
                                {f}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={createWhatsAppLink(
                          config.whatsappNumber,
                          `Hi ${config.name}! I'm interested in the ${plan.name} Plan (${shownPrice} — ${shownSub}).`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className={`mt-8 w-full rounded-full py-2.5 pl-6 pr-2.5 text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-between transition-colors ${
                          plan.featured
                            ? "bg-black text-white hover:bg-zinc-800"
                            : "bg-white text-black hover:bg-zinc-200"
                        }`}
                      >
                        <span>Get Started</span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            plan.featured
                              ? "bg-white text-black"
                              : "bg-black text-white"
                          }`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </a>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== 7. YOUR FITNESS JOURNEY (EXACT 7/5 + 5/7 BENTO WITH FLOATING 3D PROPS!) ==================== */}
        <section className="bg-[#0B0B0B] py-24 sm:py-32 border-t border-white/5 overflow-x-clip">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-3">
                How It Works
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.03em]">
                Your Fitness{" "}
                <span className="text-silver-gradient">Journey.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400">
                Simple steps from your first visit to real results.
              </p>
            </Reveal>

            {/* ROW 1: Wide (7) + Narrow (5) with overlapping Floating Twin Dumbbells */}
            <div className="relative grid lg:grid-cols-12 gap-5 mb-5">
              {/* Floating 3D Twin Dumbbells straddling seam between Card 1 & 2! */}
              <FloatingScrollProp
                scrollYRange={[-30, 30]}
                rotateRange={[-12, 10]}
                className="hidden lg:block absolute z-30 left-[58.3%] -translate-x-1/2 -top-10"
              >
                <TwinDumbbells3D className="w-48 h-48" />
              </FloatingScrollProp>

              {/* Card 01 (Wide 7 cols — Bright Silver Surface) */}
              <Reveal className="lg:col-span-7">
                <div className="relative h-full min-h-[260px] sm:min-h-[290px] rounded-[30px] bg-gradient-to-br from-[#F4F4F5] via-[#E4E4E7] to-[#A1A1AA] text-black p-8 sm:p-11 overflow-hidden border border-white/40 flex flex-col justify-between">
                  {/* Subtle curved glass arc like screenshot */}
                  <div className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-white/35" />
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.03] max-w-sm">
                      {journeySteps[0]?.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 shrink-0 opacity-70" />
                  </div>
                  <p className="relative z-10 text-sm sm:text-base text-zinc-800 max-w-sm mt-6 leading-relaxed">
                    {journeySteps[0]?.description}
                  </p>
                </div>
              </Reveal>

              {/* Card 02 (Narrow 5 cols — Frosted Graphite Surface) */}
              <Reveal delay={0.08} className="lg:col-span-5">
                <div className="relative h-full min-h-[260px] sm:min-h-[290px] rounded-[30px] bg-gradient-to-br from-[#27272A] via-[#1C1C1F] to-[#111113] text-white p-8 sm:p-11 overflow-hidden border border-white/15 flex flex-col justify-between">
                  <div className="pointer-events-none absolute -left-24 -bottom-24 w-64 h-64 rounded-full bg-white/[0.04]" />
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.05]">
                      {journeySteps[1]?.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 shrink-0 opacity-60" />
                  </div>
                  <p className="relative z-10 text-sm text-zinc-300 mt-6 leading-relaxed">
                    {journeySteps[1]?.description}
                  </p>
                </div>
              </Reveal>
            </div>

            {/* ROW 2: Narrow (5) + Wide (7) with overlapping Floating Shaker Bottle & Owner Portrait! */}
            <div className="relative grid lg:grid-cols-12 gap-5">
              {/* Floating 3D Shaker Bottle straddling bottom seam between Card 3 & 4! */}
              <FloatingScrollProp
                scrollYRange={[26, -34]}
                rotateRange={[-8, 12]}
                className="hidden lg:block absolute z-30 left-[41.6%] -translate-x-1/2 -bottom-16"
              >
                <ShakerBottle3D className="w-36 h-48" />
              </FloatingScrollProp>

              {/* Card 03 (Narrow 5 cols — Mid Slate Dark Surface) */}
              <Reveal delay={0.04} className="lg:col-span-5">
                <div className="relative h-full min-h-[260px] sm:min-h-[300px] rounded-[30px] bg-gradient-to-br from-[#3F3F46] via-[#27272A] to-[#18181B] text-white p-8 sm:p-11 overflow-hidden border border-white/15 flex flex-col justify-between">
                  <div className="pointer-events-none absolute -right-16 -top-16 w-60 h-60 rounded-full bg-white/[0.06]" />
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.05]">
                      {journeySteps[2]?.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 shrink-0 opacity-60" />
                  </div>
                  <p className="relative z-10 text-sm text-zinc-200 mt-6 leading-relaxed lg:pr-12">
                    {journeySteps[2]?.description}
                  </p>
                </div>
              </Reveal>

              {/* Card 04 (Wide 7 cols — Metallic Charcoal with Gym Owner Rising Up!) */}
              <Reveal delay={0.1} className="lg:col-span-7">
                <div className="relative h-full min-h-[280px] sm:min-h-[300px] rounded-[30px] bg-gradient-to-br from-[#1C1C20] via-[#121214] to-[#09090B] text-white p-8 sm:p-11 border border-white/15 flex flex-col justify-between overflow-visible">
                  <div className="pointer-events-none absolute inset-0 rounded-[30px] overflow-hidden">
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/[0.05] blur-2xl" />
                  </div>

                  {/* Gym owner portrait rising cleanly out of top-right corner like screenshot! */}
                  <div className="hidden sm:block absolute bottom-0 right-4 md:right-7 w-44 md:w-56 h-[112%] pointer-events-none z-20 overflow-hidden rounded-b-[28px]">
                    <img
                      src={ownerPhoto}
                      alt={`${trainerName} at FT Fitness`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top grayscale contrast-125 [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_100%)] rounded-t-[28px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#121214]/65 via-transparent to-transparent" />
                  </div>

                  <div className="relative z-10 flex items-start justify-between gap-4 sm:pr-48">
                    <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.03]">
                      {journeySteps[3]?.title}
                    </h3>
                  </div>
                  <p className="relative z-10 text-sm sm:text-base text-zinc-300 sm:max-w-[270px] mt-6 leading-relaxed">
                    {journeySteps[3]?.description}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==================== 8. SPLIT FAQ ACCORDION (GYM OWNER + PARALLAX!) ==================== */}
        <section
          ref={faqRef}
          id="faq"
          className="bg-[#070707] py-24 sm:py-32 border-t border-white/5 overflow-x-clip"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
            {/* Gym Owner Portrait with Scroll Parallax & Seamless Dark Studio Blend */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <motion.div
                style={{ y: ownerY }}
                className="relative rounded-[32px] overflow-hidden border border-white/10 bg-[#0F0F11] aspect-[4/5] shadow-2xl"
              >
                <img
                  src={ownerPhoto}
                  alt={`${trainerName} — Owner of FT Fitness Nagpur`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top grayscale contrast-125 brightness-95"
                />
                {/* Seamless edge vignette blending into dark theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#070707]/60" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-zinc-300">
                    Head Coach &amp; Owner
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold mt-1">
                    {trainerName}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Accordion Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em]">
                  Questions?
                  <span className="block text-silver-gradient">
                    We&apos;ve got answers.
                  </span>
                </h2>
                <p className="text-sm text-zinc-400 mt-4 mb-9 max-w-lg">
                  Everything you want to know before stepping onto the floor at
                  FT Fitness, Borgaon Road, Nagpur.
                </p>
              </Reveal>

              <div className="space-y-3.5">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === faq.id;
                  return (
                    <Reveal key={faq.id} delay={idx * 0.04}>
                      <motion.div
                        layout
                        className={`rounded-[22px] border transition-colors overflow-hidden ${
                          isOpen
                            ? "bg-[#161618] border-white/25"
                            : "bg-[#111113] border-white/10 hover:border-white/20"
                        }`}
                      >
                        <button
                          onClick={() => setOpenFaq(isOpen ? "" : faq.id)}
                          className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                        >
                          <span className="font-[family-name:var(--font-display)] font-semibold text-base sm:text-lg text-white">
                            {faq.question}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 320,
                              damping: 26,
                            }}
                            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              isOpen
                                ? "bg-white text-black"
                                : "bg-white/10 text-white"
                            }`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.34, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <p className="px-6 pb-6 text-sm text-zinc-300 leading-relaxed border-t border-white/10 pt-4">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 9. VIDEO REELS + INFINITE REVIEWS MARQUEE ==================== */}
        <section
          id="reviews"
          className="bg-[#0B0B0B] py-24 sm:py-32 border-t border-white/5 overflow-x-clip"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-3">
                Testimonials &amp; Reels
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl font-bold tracking-[-0.03em]">
                What Our{" "}
                <span className="text-silver-gradient">Members Say.</span>
              </h2>
            </Reveal>

            <div className="grid sm:grid-cols-3 gap-5 max-w-5xl mx-auto mb-20">
              {videoReels.map((reel) => (
                <button
                  key={reel.id}
                  onClick={() =>
                    setActiveReel({
                      title: reel.title,
                      url: reel.videoUrl,
                      thumb: reel.thumbnail,
                    })
                  }
                  className="group relative rounded-[26px] overflow-hidden aspect-[9/14] sm:aspect-[3/4] border border-white/15 bg-black text-left cursor-pointer"
                >
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale contrast-120 brightness-75 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-black ml-0.5" />
                    </span>
                  </span>
                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <p className="font-[family-name:var(--font-display)] font-bold text-base">
                      {reel.title}
                    </p>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      {reel.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="relative py-6">
            <div className="animate-marquee-slow gap-5 px-3">
              {[...reviews, ...reviews].map((rev, i) => (
                <div
                  key={`${rev.id}-${i}`}
                  className="w-[300px] sm:w-[350px] shrink-0 rounded-[24px] bg-[#141414] border border-white/12 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white text-black font-bold text-xs flex items-center justify-center">
                          {rev.author.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-semibold leading-tight">
                            {rev.author}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            {rev.relativeTime}
                          </p>
                        </div>
                      </div>
                      {rev.source === "Google" && (
                        <GoogleIcon className="w-4 h-4 shrink-0" />
                      )}
                    </div>
                    <Stars rating={rev.rating} />
                    <p className="font-[family-name:var(--font-display)] font-bold text-sm mt-3">
                      {rev.title}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    <span>{rev.source} Review</span>
                    {rev.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center text-center px-5">
            <div className="inline-flex items-center gap-3 mb-2">
              <GoogleIcon className="w-5 h-5" />
              <Stars rating={config.overallRating} />
            </div>
            <p className="text-xs text-zinc-400">
              Rated{" "}
              <strong className="text-white">
                {config.overallRating.toFixed(1)} out of 5
              </strong>{" "}
              across {config.totalReviewCount} Google &amp; Justdial reviews
            </p>
            <a
              href={config.googleReviewWriteUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 rounded-full border border-white/25 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-colors"
            >
              Write a Google Review
            </a>
          </div>
        </section>

        {/* ==================== 10. FREE TRIAL FORM → ADMIN LEADS ==================== */}
        <section
          id="trial"
          className="bg-[#070707] py-24 sm:py-32 border-t border-white/5"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-3">
                  More Than Workouts
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.03]">
                  A Lifestyle{" "}
                  <span className="text-silver-gradient">Transformation.</span>
                </h2>
                <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                  Book your complimentary trial session at FT Fitness, Borgaon
                  Road, Nagpur. Your inquiry saves directly into the Owner Admin
                  Leads Inbox and connects straight to WhatsApp.
                </p>
                <div className="mt-7 space-y-2.5 text-sm text-zinc-300">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white" />
                    Zero pressure, free floor tour &amp; trial workout
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white" />
                    Morning &amp; evening slots available
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-white" />
                    Beginner, calisthenics &amp; women-friendly
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[30px] bg-[#121212] border border-white/12 p-7 sm:p-10">
                {leadDone ? (
                  <div className="py-10 text-center">
                    <div className="w-14 h-14 rounded-full bg-white text-black mx-auto flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold">
                      Booked, {leadName}!
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2">
                      Saved to{" "}
                      <Link href="/admin" className="underline text-white">
                        Admin Leads Inbox
                      </Link>
                      . Tap below to confirm instantly on WhatsApp.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <a
                        href={createWhatsAppLink(
                          config.whatsappNumber,
                          `Hi ${config.name}! I'm ${leadName} (${leadPhone}) — booked a ${leadBatch} Free Trial for ${leadGoal}.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Confirm on WhatsApp
                      </a>
                      <button
                        onClick={() => {
                          setLeadDone(false);
                          setLeadName("");
                          setLeadPhone("");
                          setLeadMsg("");
                        }}
                        className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.16em] cursor-pointer"
                      >
                        Submit Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleTrialSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full rounded-2xl bg-[#0A0A0A] border border-white/15 px-4 py-3.5 text-sm outline-none focus:border-white"
                      />
                      <input
                        required
                        type="tel"
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        placeholder="WhatsApp / Phone Number *"
                        className="w-full rounded-2xl bg-[#0A0A0A] border border-white/15 px-4 py-3.5 text-sm outline-none focus:border-white"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <select
                        value={leadGoal}
                        onChange={(e) => setLeadGoal(e.target.value)}
                        className="w-full rounded-2xl bg-[#0A0A0A] border border-white/15 px-4 py-3.5 text-sm outline-none focus:border-white"
                      >
                        <option>Muscle Gain</option>
                        <option>Fat Loss</option>
                        <option>Calisthenics</option>
                        <option>Beginners</option>
                        <option>Women&apos;s Fitness</option>
                        <option>Personal Training</option>
                      </select>
                      <div className="grid grid-cols-2 gap-2">
                        {(["Morning", "Evening"] as const).map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setLeadBatch(b)}
                            className={`rounded-2xl py-3 text-xs font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                              leadBatch === b
                                ? "bg-white text-black border-white"
                                : "bg-[#0A0A0A] text-zinc-400 border-white/15"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      value={leadMsg}
                      onChange={(e) => setLeadMsg(e.target.value)}
                      placeholder="Any question about fees, timings, or personal training?"
                      className="w-full rounded-2xl bg-[#0A0A0A] border border-white/15 px-4 py-3 text-sm outline-none focus:border-white resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full bg-white text-black py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Reserve My Free Trial
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER + MAP ==================== */}
      <footer
        id="visit"
        className="bg-[#0B0B0B] border-t border-white/10 pt-20 pb-10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            <div className="lg:col-span-5 space-y-6">
              <BrandLogo name={config.name} logoUrl={config.logoUrl} />
              <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Join our list for{" "}
                <span className="text-silver-gradient">
                  tips, batches &amp; offers!
                </span>
              </h3>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  value={subValue}
                  onChange={(e) => setSubValue(e.target.value)}
                  placeholder="Enter email or WhatsApp number"
                  className="flex-1 rounded-full bg-[#141414] border border-white/15 px-5 py-3 text-sm outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="rounded-full bg-white text-black pl-5 pr-2 py-2 text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-zinc-200"
                >
                  Subscribe
                  <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                </button>
              </form>
              {subDone && (
                <p className="text-xs text-zinc-300">
                  Subscribed! Saved inside Admin dashboard.
                </p>
              )}

              <div className="space-y-2 text-sm text-zinc-400 pt-2">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-white" />
                  {config.fullAddress}
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-white" />
                  {config.displayPhone}
                </p>
                <div className="pt-1 space-y-1 text-xs">
                  {config.timings.map((t) => (
                    <p key={t.label} className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-zinc-500" />
                      {t.label}:{" "}
                      <span className="text-zinc-200">{t.time}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-zinc-200"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={config.justdialUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Justdial"
                  className="w-10 h-10 rounded-full border border-white/20 text-white text-[10px] font-bold flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                >
                  JD
                </a>
                <a
                  href={config.googleMapsLink}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Google Maps"
                  className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                </a>
                <Link
                  href="/admin"
                  aria-label="Owner Admin"
                  className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                >
                  <Lock className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-500 mb-5">
                Sitemap
              </p>
              <ul className="space-y-3 text-sm">
                {floatingMenuLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="flex items-center justify-between text-zinc-300 hover:text-white border-b border-white/5 pb-2"
                    >
                      {l.label}
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-[24px] overflow-hidden border border-white/15 h-[280px] lg:h-full min-h-[280px] bg-[#141414]">
                <iframe
                  title="FT Fitness Borgaon Road Nagpur Google Map"
                  src={config.googleMapsEmbed}
                  className="w-full h-full grayscale invert-[0.9] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>
              © 2026 {config.name} · {config.shortLocation}. All rights reserved.
            </p>
            <p>Unisex Strength · Calisthenics · Personal Coaching</p>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {/* UPGRADED SWIPEABLE LIGHTBOX WITH THUMBNAIL STRIP */}
      <AnimatePresence>
        {lightboxIdx !== null && gallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex items-center justify-between text-white"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.18em]">
                  {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(gallery.length).padStart(2, "0")}
                </span>
                <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-zinc-400">
                  {config.name} Gallery
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery"
                className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Swipeable Photo */}
            <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (lightboxIdx - 1 + gallery.length) % gallery.length
                  );
                }}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-0 z-10 w-12 h-12 rounded-full border border-white/20 bg-black/60 backdrop-blur-md hover:bg-white hover:text-black items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIdx}
                  initial={{ opacity: 0, scale: 0.96, x: 24 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.96, x: -24 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -55)
                      setLightboxIdx((lightboxIdx + 1) % gallery.length);
                    else if (info.offset.x > 55)
                      setLightboxIdx(
                        (lightboxIdx - 1 + gallery.length) % gallery.length
                      );
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-4xl w-full flex flex-col items-center cursor-grab active:cursor-grabbing"
                >
                  <img
                    src={gallery[lightboxIdx].src}
                    alt={gallery[lightboxIdx].title}
                    draggable={false}
                    className="max-h-[60vh] sm:max-h-[65vh] w-auto max-w-full object-contain grayscale contrast-115 rounded-[22px] border border-white/10 shadow-2xl"
                  />
                  <div className="mt-4 text-center px-2">
                    <h4 className="font-[family-name:var(--font-display)] text-lg sm:text-2xl font-bold">
                      {gallery[lightboxIdx].title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      {gallery[lightboxIdx].caption}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % gallery.length);
                }}
                aria-label="Next photo"
                className="hidden sm:flex absolute right-0 z-10 w-12 h-12 rounded-full border border-white/20 bg-black/60 backdrop-blur-md hover:bg-white hover:text-black items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Thumbnail Filmstrip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2.5 overflow-x-auto max-w-full py-1 px-2"
            >
              {gallery.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Jump to ${thumb.title}`}
                  className={`relative shrink-0 w-14 h-10 sm:w-16 sm:h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === lightboxIdx
                      ? "border-white scale-105 opacity-100"
                      : "border-transparent opacity-45 hover:opacity-80"
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.title}
                    className="w-full h-full object-cover grayscale"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REEL MODAL */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-md flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full rounded-[28px] overflow-hidden border border-white/20 bg-[#111111]"
            >
              <button
                onClick={() => setActiveReel(null)}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={activeReel.thumb}
                alt={activeReel.title}
                className="w-full aspect-[4/5] object-cover grayscale"
              />
              <div className="p-5 text-center space-y-3">
                <h4 className="font-[family-name:var(--font-display)] font-bold text-lg">
                  {activeReel.title}
                </h4>
                <a
                  href={activeReel.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2"
                >
                  <InstagramIcon className="w-4 h-4" />
                  Watch Reel on Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING WHATSAPP */}
      <motion.a
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: "spring" }}
        href={createWhatsAppLink(
          config.whatsappNumber,
          `Hi ${config.name}! I visited your website and want details about memberships and a free trial.`
        )}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-white text-black px-4 py-3.5 shadow-2xl flex items-center gap-2 border border-zinc-200 hover:scale-105 transition-transform"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-40" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-black" />
        </span>
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-[0.16em]">
          WhatsApp
        </span>
      </motion.a>
    </div>
  );
}