"use client";

import React from "react";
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
        {/* Soft moon glow behind sakura silhouette */}
        <div
          className="absolute -right-12 top-10 h-80 w-80 rounded-full blur-3xl"
          style={{ background: "rgba(244, 114, 182, 0.14)" }}
        />

        {/* Artistic Sakura Tree Silhouette anchored on the right/bottom */}
        <svg
          viewBox="0 0 800 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 right-0 h-[85vh] w-auto max-w-[92vw] opacity-40 sm:opacity-55"
        >
          {/* Main trunk & sweeping branches */}
          <path
            d="M660 700 C650 610 640 540 610 470 C585 410 535 365 460 325 C390 288 310 272 225 268"
            stroke="#3b1d2e"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M615 490 C635 420 675 355 745 295"
            stroke="#3b1d2e"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M525 362 C495 295 450 235 375 182"
            stroke="#3b1d2e"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M425 310 C370 255 320 205 240 165"
            stroke="#3b1d2e"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M565 405 C625 365 690 345 775 340"
            stroke="#3b1d2e"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M350 282 C295 315 245 325 185 320"
            stroke="#3b1d2e"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M480 270 C505 205 555 155 620 120"
            stroke="#3b1d2e"
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Layered sakura blossom clouds */}
          <g fill="#f472b6" opacity="0.28">
            <ellipse cx="220" cy="255" rx="95" ry="52" />
            <ellipse cx="350" cy="185" rx="115" ry="62" />
            <ellipse cx="520" cy="175" rx="125" ry="66" />
            <ellipse cx="660" cy="245" rx="120" ry="68" />
            <ellipse cx="735" cy="335" rx="95" ry="55" />
            <ellipse cx="265" cy="165" rx="85" ry="48" />
          </g>
          <g fill="#f9a8d4" opacity="0.25">
            <ellipse cx="245" cy="240" rx="70" ry="38" />
            <ellipse cx="375" cy="168" rx="82" ry="44" />
            <ellipse cx="485" cy="205" rx="85" ry="45" />
            <ellipse cx="615" cy="145" rx="78" ry="42" />
            <ellipse cx="705" cy="285" rx="74" ry="40" />
            <ellipse cx="190" cy="312" rx="64" ry="34" />
          </g>
          <g fill="#fbcfe8" opacity="0.26">
            <circle cx="215" cy="235" r="22" />
            <circle cx="275" cy="260" r="18" />
            <circle cx="345" cy="158" r="24" />
            <circle cx="420" cy="195" r="20" />
            <circle cx="515" cy="145" r="26" />
            <circle cx="585" cy="192" r="22" />
            <circle cx="665" cy="210" r="24" />
            <circle cx="725" cy="278" r="20" />
            <circle cx="175" cy="308" r="16" />
          </g>
        </svg>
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
