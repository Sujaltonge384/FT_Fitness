"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { TrainerCard } from "@/lib/gymStore";

interface CoachCardDeckProps {
  trainerName: string;
  cards: TrainerCard[];
}

export default function CoachCardDeck({
  trainerName,
  cards,
}: CoachCardDeckProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [bioOpen, setBioOpen] = useState(false);

  // Two-phase shuffle: "fan" pulls outgoing & incoming cards apart side-by-side
  // (exact moment at 0:04 in your clip), then snaps incoming cleanly to center!
  const [swapState, setSwapState] = useState<{
    dir: 1 | -1;
    outIdx: number;
    inIdx: number;
  } | null>(null);

  const timerRef = useRef<number | null>(null);
  const total = cards.length;
  const safeActive = total > 0 ? activeIdx % total : 0;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (total === 0) return null;

  const triggerSwap = (dir: 1 | -1) => {
    if (total <= 1 || swapState) return;
    setBioOpen(false);
    const outIdx = safeActive;
    const inIdx = (safeActive + dir + total) % total;

    // Phase 1: Pull both cards apart in a smooth fanned arc
    setSwapState({ dir, outIdx, inIdx });

    // Phase 2: Bring incoming card upright to front & tuck outgoing behind
    timerRef.current = window.setTimeout(() => {
      setActiveIdx(inIdx);
      setSwapState(null);
      timerRef.current = null;
    }, 210);
  };

  const getCardPose = (idx: number) => {
    // Mid-shuffle arc matching frame 0:04 of the reference video
    if (swapState) {
      const { dir, outIdx, inIdx } = swapState;
      if (idx === inIdx) {
        return {
          x: dir === 1 ? -78 : 78,
          y: -14,
          rotate: dir === 1 ? -9 : 9,
          scale: 0.99,
          opacity: 1,
          zIndex: 35,
          blur: false,
        };
      }
      if (idx === outIdx) {
        return {
          x: dir === 1 ? 86 : -86,
          y: 6,
          rotate: dir === 1 ? 11 : -11,
          scale: 0.93,
          opacity: 0.9,
          zIndex: 25,
          blur: false,
        };
      }
      // Remaining back card settles softly behind
      return {
        x: dir === 1 ? -22 : 22,
        y: -10,
        rotate: dir === 1 ? -4 : 4,
        scale: 0.89,
        opacity: 0.45,
        zIndex: 10,
        blur: true,
      };
    }

    // Resting fanned 3-card stack
    const diff = (idx - safeActive + total) % total;
    if (diff === 0) {
      return {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        zIndex: 30,
        blur: false,
      };
    }
    if (diff === 1) {
      return {
        x: 28,
        y: 6,
        rotate: 8,
        scale: 0.92,
        opacity: 0.62,
        zIndex: 15,
        blur: true,
      };
    }
    if (diff === total - 1) {
      return {
        x: -28,
        y: 6,
        rotate: -8,
        scale: 0.92,
        opacity: 0.62,
        zIndex: 14,
        blur: true,
      };
    }
    return {
      x: 0,
      y: -14,
      rotate: 0,
      scale: 0.88,
      opacity: 0.35,
      zIndex: 5,
      blur: true,
    };
  };

  return (
    <div
      id="coach"
      className="relative mt-16 sm:mt-20 py-10 sm:py-16 flex items-center justify-center overflow-x-clip"
    >
      {/* Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <p className="font-[family-name:var(--font-display)] font-bold tracking-[-0.05em] leading-[0.86] text-[clamp(4rem,16vw,14rem)] text-white/[0.04] text-center whitespace-nowrap">
          Meet The Coach
        </p>
      </div>

      <div className="relative z-10 max-w-2xl w-full mx-auto px-4 flex items-center justify-center gap-3 sm:gap-12">
        {/* Previous Arrow */}
        <motion.button
          suppressHydrationWarning 
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={() => triggerSwap(-1)}
          aria-label="Previous coach photo"
          className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 bg-black/65 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer z-40"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        {/* Stacked Swipeable Deck */}
        <div className="relative w-[248px] sm:w-[330px] h-[375px] sm:h-[465px] shrink-0">
          {cards.map((card, i) => {
            const pose = getCardPose(i);
            const isFront = !swapState && i === safeActive;

            return (
              <motion.div
                key={card.id}
                animate={{
                  x: pose.x,
                  y: pose.y,
                  rotate: pose.rotate,
                  scale: pose.scale,
                  opacity: pose.opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: swapState ? 260 : 210,
                  damping: swapState ? 24 : 23,
                  mass: 0.95,
                }}
                style={{ zIndex: pose.zIndex, touchAction: "pan-y" }}
                drag={isFront ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.28}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50 || info.velocity.x < -400) {
                    triggerSwap(1);
                  } else if (info.offset.x > 50 || info.velocity.x > 400) {
                    triggerSwap(-1);
                  }
                }}
                className={`absolute inset-0 rounded-[30px] overflow-hidden border border-white/15 bg-[#161618] shadow-[0_28px_70px_rgba(0,0,0,0.75)] select-none ${
                  isFront ? "cursor-grab active:cursor-grabbing" : ""
                }`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  draggable={false}
                  className={`w-full h-full object-cover object-top grayscale contrast-120 transition-all duration-300 ${
                    pose.blur
                      ? "blur-[1.8px] brightness-[0.55]"
                      : "brightness-95"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />

                {/* Top-right '+' button visible on every card during the swap arc! */}
                <button
                suppressHydrationWarning 
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isFront) setBioOpen((v) => !v);
                    else triggerSwap(1);
                  }}
                  aria-label={isFront ? "Toggle coach bio" : "Bring card forward"}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer z-20"
                >
                  <Plus
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isFront && bioOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                {/* Bottom Card Details */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-300 mb-1">
                    {trainerName} · {String(i + 1).padStart(2, "0")}/
                    {String(total).padStart(2, "0")}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1">{card.role}</p>

                  <AnimatePresence>
                    {isFront && bioOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-xs text-zinc-200 leading-relaxed mt-3 pt-3 border-t border-white/20 overflow-hidden"
                      >
                        {card.bio}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Next Arrow */}
        <motion.button
          suppressHydrationWarning 
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={() => triggerSwap(1)}
          aria-label="Next coach photo"
          className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 bg-black/65 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer z-40"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}