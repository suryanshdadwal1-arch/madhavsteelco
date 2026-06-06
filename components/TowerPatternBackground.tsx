"use client";

import { useId } from "react";

type TowerPatternBackgroundProps = {
  tone?: "light" | "dark";
  opacity?: number;
  className?: string;
};

export function TowerPatternBackground({
  tone = "light",
  opacity,
  className = "",
}: TowerPatternBackgroundProps) {
  const patternId = `tower-pattern-${useId().replace(/:/g, "")}`;
  const stroke = tone === "dark" ? "#FFFFFF" : "#082B4C";
  const resolvedOpacity = opacity ?? (tone === "dark" ? 0.08 : 0.06);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity: resolvedOpacity }}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
      >
        <defs>
          <linearGradient id={`${patternId}-fade`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.55" />
            <stop offset="18%" stopColor="white" stopOpacity="1" />
            <stop offset="82%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0.25" />
          </linearGradient>
          <mask id={`${patternId}-mask`}>
            <rect width="1440" height="360" fill={`url(#${patternId}-fade)`} />
          </mask>
          <g id={`${patternId}-tower`} fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round">
            <path d="M120 24 74 236h92L120 24Z" strokeWidth="2" />
            <path d="M120 24v212M88 118h64M82 154h76M78 194h84M74 236h92" strokeWidth="1.25" />
            <path d="M95 236 120 24 145 236M82 154l76 40M158 154l-76 40M88 118l70 36M152 118l-70 36M96 80h48" strokeWidth="1" />
            <path d="M84 80h72M62 114h116M45 150h150" strokeWidth="1.15" />
            <path d="M84 80 60 96M156 80l25 16M62 114l-28 18M178 114l29 18M45 150l-32 20M195 150l33 20" strokeWidth="0.95" />
            <path d="M92 236h56M104 214h32M112 190h16" strokeWidth="1" />
          </g>
          <pattern id={patternId} width="260" height="270" patternUnits="userSpaceOnUse">
            <g fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round">
              <use href={`#${patternId}-tower`} />
            </g>
          </pattern>
        </defs>
        <g mask={`url(#${patternId}-mask)`}>
          <rect width="1440" height="360" fill={`url(#${patternId})`} />
        </g>
        <g fill="none" stroke={stroke} strokeLinecap="round" mask={`url(#${patternId}-mask)`}>
          <path d="M-80 94C210 28 420 126 710 70s505-8 810-56" strokeWidth="1.2" />
          <path d="M-80 138C210 72 420 170 710 114s505-8 810-56" strokeWidth="1" />
          <path d="M-80 183C210 117 420 215 710 159s505-8 810-56" strokeWidth="0.9" />
        </g>
      </svg>
    </div>
  );
}
