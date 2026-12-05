"use client";

import React from "react";
import Image from "next/image";
import { useSeason } from "@/context/SeasonContext";

export default function SeasonalBackdropArt() {
  const { season } = useSeason();

  if (season === "spring") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden transition-opacity duration-700"
        style={{ zIndex: 0 }}
      >
        {/* Soft moon glow behind comic sakura tree */}
        <div
          className="absolute right-[6%] top-8 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "rgba(244, 114, 182, 0.16)" }}
        />

        {/* Comic-illustrated SVG Sakura Tree (brown branches + pink sakura leaves) */}
        <Image
          src="/seasons/sakura-tree.svg"
          alt=""
          width={900}
          height={760}
          priority
          className="absolute bottom-0 right-0 h-[86vh] w-auto max-w-[95vw] select-none object-contain object-right-bottom opacity-65 sm:opacity-75"
        />
      </div>
    );
  }

  if (season === "summer") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden transition-opacity duration-700"
        style={{ zIndex: 0 }}
      >
        {/* Warm coastal dusk horizon sun + ocean reflection glow */}
        <div
          className="absolute -top-28 right-[12%] h-96 w-96 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(251, 191, 36, 0.22), rgba(249, 115, 22, 0.06) 65%, transparent)",
          }}
        />
        <div
          className="absolute -bottom-24 left-[8%] h-80 w-[34rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse, rgba(45, 212, 191, 0.16), transparent 70%)",
          }}
        />

        {/* Subtle coastal waves & palm silhouettes along the bottom edge */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 left-0 h-44 w-full opacity-35 sm:h-56"
        >
          <path
            fill="#0d3b42"
            opacity="0.45"
            d="M0,224 C240,180 480,260 720,224 C960,188 1200,256 1440,214 L1440,320 L0,320 Z"
          />
          <path
            fill="#0a2930"
            opacity="0.65"
            d="M0,256 C320,295 620,215 960,254 C1180,278 1320,248 1440,262 L1440,320 L0,320 Z"
          />
        </svg>
      </div>
    );
  }

  return null;
}
