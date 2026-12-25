"use client";

import React, { useId, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface FloatPropProps {
  children: React.ReactNode;
  className?: string;
  scrollYRange?: [number, number];
  rotateRange?: [number, number];
}

function useSafeSvgId() {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/**
 * Scroll-driven heavy parallax wrapper matching FitFlow's floating 3D objects
 */
export function FloatingScrollProp({
  children,
  className = "",
  scrollYRange = [-32, 32],
  rotateRange = [-10, 10],
}: FloatPropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.7,
  });

  const y = useTransform(smooth, [0, 1], scrollYRange);
  const rotate = useTransform(smooth, [0, 1], rotateRange);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, rotate }}
        animate={{ translateY: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
        className="drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)] select-none pointer-events-none"
      >
        {children}
      </motion.div>
    </div>
  );
}

/** 3D Brushed Steel & Obsidian Dumbbell */
export function SteelDumbbell3D({
  className = "w-44 h-44",
}: {
  className?: string;
}) {
  const uid = useSafeSvgId();
  const metalLight = `${uid}-metalLight`;
  const plateDark = `${uid}-plateDark`;
  const rimGlow = `${uid}-rimGlow`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 220"
      overflow="visible"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id={metalLight} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#B4B4BC" />
          <stop offset="100%" stopColor="#2E2E33" />
        </linearGradient>
        <linearGradient id={plateDark} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#63636B" />
          <stop offset="45%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#0D0D10" />
        </linearGradient>
        <radialGradient id={rimGlow} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#121216" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <g transform="rotate(-34 110 110)">
        {/* Handle bar */}
        <rect
          x="64"
          y="99"
          width="92"
          height="22"
          rx="11"
          fill={`url(#${metalLight})`}
        />
        <rect
          x="74"
          y="102"
          width="72"
          height="5"
          rx="2.5"
          fill="#FFFFFF"
          opacity="0.55"
        />

        {/* Left outer plate */}
        <rect
          x="26"
          y="62"
          width="26"
          height="96"
          rx="13"
          fill={`url(#${plateDark})`}
        />
        <ellipse cx="32" cy="110" rx="12" ry="44" fill={`url(#${rimGlow})`} />

        {/* Left inner plate */}
        <rect
          x="48"
          y="48"
          width="30"
          height="124"
          rx="15"
          fill={`url(#${metalLight})`}
        />
        <rect
          x="52"
          y="52"
          width="22"
          height="116"
          rx="11"
          fill={`url(#${plateDark})`}
        />
        <ellipse cx="56" cy="110" rx="8" ry="50" fill="#FFFFFF" opacity="0.18" />

        {/* Right inner plate */}
        <rect
          x="142"
          y="48"
          width="30"
          height="124"
          rx="15"
          fill={`url(#${metalLight})`}
        />
        <rect
          x="146"
          y="52"
          width="22"
          height="116"
          rx="11"
          fill={`url(#${plateDark})`}
        />
        <ellipse
          cx="164"
          cy="110"
          rx="11"
          ry="48"
          fill={`url(#${rimGlow})`}
          opacity="0.72"
        />

        {/* Right outer plate */}
        <rect
          x="168"
          y="62"
          width="26"
          height="96"
          rx="13"
          fill={`url(#${plateDark})`}
        />
        <ellipse cx="188" cy="110" rx="12" ry="44" fill={`url(#${rimGlow})`} />
        <ellipse cx="189" cy="110" rx="4.5" ry="18" fill="#18181B" />
      </g>
    </svg>
  );
}

/** 3D Matte Charcoal & Chrome Gym Shaker Bottle */
export function ShakerBottle3D({
  className = "w-40 h-48",
}: {
  className?: string;
}) {
  const uid = useSafeSvgId();
  const bottleBody = `${uid}-bottleBody`;
  const capGrad = `${uid}-capGrad`;
  const chromeBand = `${uid}-chromeBand`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 240"
      overflow="visible"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id={bottleBody} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#71717A" />
          <stop offset="28%" stopColor="#F4F4F5" />
          <stop offset="56%" stopColor="#46464F" />
          <stop offset="100%" stopColor="#141418" />
        </linearGradient>
        <linearGradient id={capGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="50%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#0D0D10" />
        </linearGradient>
        <linearGradient id={chromeBand} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3F3F46" />
          <stop offset="35%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#71717A" />
          <stop offset="100%" stopColor="#27272A" />
        </linearGradient>
      </defs>
      <g transform="rotate(-14 90 120)">
        {/* Handle loop */}
        <path
          d="M116 32 C142 32, 146 66, 126 70"
          stroke={`url(#${chromeBand})`}
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Spout cap */}
        <rect
          x="66"
          y="18"
          width="28"
          height="22"
          rx="7"
          fill={`url(#${capGrad})`}
        />
        {/* Main lid */}
        <rect
          x="44"
          y="34"
          width="92"
          height="30"
          rx="12"
          fill={`url(#${capGrad})`}
        />
        <rect
          x="44"
          y="54"
          width="92"
          height="10"
          rx="5"
          fill={`url(#${chromeBand})`}
        />
        {/* Bottle body */}
        <path
          d="M42 64 L138 64 L130 202 C129 214, 118 222, 90 222 C62 222, 51 214, 50 202 Z"
          fill={`url(#${bottleBody})`}
        />
        {/* Specular vertical highlight */}
        <path
          d="M66 74 L71 206"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.42"
        />
        {/* Grip rings */}
        <rect
          x="46"
          y="114"
          width="88"
          height="3.5"
          rx="1.75"
          fill="#09090B"
          opacity="0.3"
        />
        <rect
          x="47"
          y="126"
          width="86"
          height="3.5"
          rx="1.75"
          fill="#09090B"
          opacity="0.25"
        />
        <rect
          x="48"
          y="138"
          width="84"
          height="3.5"
          rx="1.75"
          fill="#09090B"
          opacity="0.2"
        />
        {/* Minimal FT badge */}
        <rect
          x="74"
          y="160"
          width="32"
          height="32"
          rx="8"
          fill="#09090B"
          opacity="0.82"
        />
        <text
          x="90"
          y="181"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.5"
        >
          FT
        </text>
      </g>
    </svg>
  );
}

/** 3D Heavy Kettlebell */
export function Kettlebell3D({
  className = "w-40 h-44",
}: {
  className?: string;
}) {
  const uid = useSafeSvgId();
  const kbSphere = `${uid}-kbSphere`;
  const kbHandle = `${uid}-kbHandle`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 220"
      overflow="visible"
      className={className}
      fill="none"
    >
      <defs>
        <radialGradient id={kbSphere} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#F4F4F5" />
          <stop offset="30%" stopColor="#63636B" />
          <stop offset="72%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#0D0D10" />
        </radialGradient>
        <linearGradient id={kbHandle} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#63636B" />
          <stop offset="100%" stopColor="#18181B" />
        </linearGradient>
      </defs>
      <g transform="rotate(10 100 110)">
        {/* Handle Arch */}
        <path
          d="M64 88 C52 38, 148 38, 136 88"
          stroke={`url(#${kbHandle})`}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M72 78 C66 48, 134 48, 128 78"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.38"
        />
        {/* Main Sphere */}
        <ellipse cx="100" cy="142" rx="68" ry="62" fill={`url(#${kbSphere})`} />
        {/* Flat bottom shadow */}
        <ellipse cx="100" cy="196" rx="34" ry="8" fill="#000000" opacity="0.6" />
        {/* Specular spot */}
        <ellipse
          cx="76"
          cy="120"
          rx="18"
          ry="11"
          transform="rotate(-28 76 120)"
          fill="#FFFFFF"
          opacity="0.32"
        />
        {/* Recessed Ring */}
        <circle
          cx="100"
          cy="144"
          r="25"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="2.5"
        />
        <text
          x="100"
          y="150"
          textAnchor="middle"
          fill="#FFFFFF"
          fillOpacity="0.92"
          fontSize="16"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          20KG
        </text>
      </g>
    </svg>
  );
}

/** 3D Pair of Overlapping Monochrome Dumbbells */
export function TwinDumbbells3D({
  className = "w-48 h-48",
}: {
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <SteelDumbbell3D className="w-[74%] h-[74%] absolute top-0 left-0 -rotate-12 opacity-95" />
      <SteelDumbbell3D className="w-[68%] h-[68%] absolute bottom-1 right-0 rotate-[68deg]" />
    </div>
  );
}

/** 3D Olympic Weight Plate */
export function WeightPlate3D({
  className = "w-40 h-40",
}: {
  className?: string;
}) {
  const uid = useSafeSvgId();
  const plateFace = `${uid}-plateFace`;
  const edgeRim = `${uid}-edgeRim`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      overflow="visible"
      className={className}
      fill="none"
    >
      <defs>
        <radialGradient id={plateFace} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#E4E4E7" />
          <stop offset="32%" stopColor="#52525B" />
          <stop offset="75%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#0D0D10" />
        </radialGradient>
        <linearGradient id={edgeRim} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#71717A" />
          <stop offset="100%" stopColor="#18181B" />
        </linearGradient>
      </defs>
      <circle cx="102" cy="104" r="82" fill="#09090B" />
      <circle cx="96" cy="96" r="80" fill={`url(#${edgeRim})`} />
      <circle cx="96" cy="96" r="71" fill={`url(#${plateFace})`} />
      <circle
        cx="96"
        cy="96"
        r="46"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="2.5"
      />
      {/* Grip slots */}
      <rect
        x="85"
        y="34"
        width="22"
        height="10"
        rx="5"
        fill="#09090B"
        opacity="0.88"
      />
      <rect
        x="85"
        y="148"
        width="22"
        height="10"
        rx="5"
        fill="#09090B"
        opacity="0.88"
      />
      <rect
        x="34"
        y="85"
        width="10"
        height="22"
        rx="5"
        fill="#09090B"
        opacity="0.88"
      />
      <rect
        x="148"
        y="85"
        width="10"
        height="22"
        rx="5"
        fill="#09090B"
        opacity="0.88"
      />
      {/* Center steel collar */}
      <circle cx="96" cy="96" r="21" fill={`url(#${edgeRim})`} />
      <circle cx="96" cy="96" r="13" fill="#070707" />
    </svg>
  );
}