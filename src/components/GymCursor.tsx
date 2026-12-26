"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function GymCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "pointer" | "view">("default");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Instant pointer + heavy spring-lagged outer ring
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.2 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.55 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add("gym-cursor-active");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-cursor='view']")) {
        setMode("view");
      } else if (target.closest("a, button, input, select, textarea, [role='button']")) {
        setMode("pointer");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.body.classList.remove("gym-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] hidden md:block">
      {/* Smooth Weighted Outer Ring / VIEW Badge */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: pressed ? 0.8 : mode === "view" ? 1.85 : mode === "pointer" ? 1.45 : 1,
          opacity: mode === "pointer" ? 0.95 : 0.65,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/60 mix-blend-difference flex items-center justify-center"
      >
        {mode === "view" && (
          <span className="text-[7px] font-bold tracking-[0.2em] text-white uppercase">
            VIEW
          </span>
        )}
      </motion.div>

      {/* Precision Monochrome Dumbbell Pointer */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: pressed ? 0.78 : mode === "pointer" ? 1.15 : 1,
          rotate: mode === "pointer" ? -18 : -35,
          opacity: mode === "view" ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
        >
          {/* Center steel bar */}
          <rect x="6" y="10.7" width="12" height="2.6" rx="1.3" fill="#FFFFFF" />
          {/* Left weights */}
          <rect x="4.5" y="6.5" width="2.8" height="11" rx="1.4" fill="#FFFFFF" />
          <rect x="1.8" y="8" width="2.2" height="8" rx="1.1" fill="#D4D4D8" />
          {/* Right weights */}
          <rect x="16.7" y="6.5" width="2.8" height="11" rx="1.4" fill="#FFFFFF" />
          <rect x="20" y="8" width="2.2" height="8" rx="1.1" fill="#D4D4D8" />
        </svg>
      </motion.div>
    </div>
  );
}