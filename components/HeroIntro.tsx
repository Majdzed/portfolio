"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Cpu,
  Flower2,
  GraduationCap,
  Leaf,
  MapPin,
  Snowflake,
  Sparkles,
  Sun,
} from "lucide-react";
import { useSeason, type Season } from "@/context/SeasonContext";
import ResumeDropdown from "@/components/ResumeDropdown";

const SEASON_ICONS: Record<
  Season,
  React.ComponentType<{ className?: string }>
> = {
  winter: Snowflake,
  spring: Flower2,
  summer: Sun,
  fall: Leaf,
};

const QUICK_STATS = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "Engineer & Master 2 (AI) · ESTIN Béjaïa",
  },
  {
    icon: Code2,
    label: "Full-Stack",
    value: "Next.js, NestJS, FastAPI, PostgreSQL",
  },
  {
    icon: Cpu,
    label: "AI / ML",
    value: "PyTorch, XGBoost, Deep RL, Graph ML",
  },
  {
    icon: MapPin,
    label: "Experience & Base",
    value: "Oasis Path Inc. (Remote) · Algeria",
  },
] as const;

export default function HeroIntro() {
  const { season, mode, meta, cycleSeason } = useSeason();
  const SeasonIcon = SEASON_ICONS[season];

  return (
    <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Personal Introduction */}
        <div className="flex flex-col items-start space-y-5 lg:col-span-7">
          {/* Seasonal Badge */}
          <button
            type="button"
            onClick={cycleSeason}
            title="Click to switch seasonal theme (or use Auto in the top bar)"
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--border-accent)",
              color: "var(--accent)",
            }}
          >
            <SeasonIcon className="h-3.5 w-3.5" />
            <span>
              {meta.label} · {meta.tagline}
              {mode === "auto" ? " · Auto" : ""}
            </span>
          </button>

          {/* Name & Headline */}
          <div className="space-y-2.5">
            <p
              className="font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: "var(--text-muted)" }}
            >
              Hello, I&apos;m
            </p>
            <h1
              className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
              style={{ color: "var(--text-primary)" }}
            >
              Zeghdar Majd
              <span className="block seasonal-gradient-text mt-1 text-2xl sm:text-4xl lg:text-[2.25rem]">
                Full-Stack &amp; AI/ML Engineer
              </span>
            </h1>
          </div>

          {/* Concise Bio */}
          <p
            className="max-w-xl text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            AI &amp; Data Science Master&apos;s student at ESTIN with production
            SaaS experience shipping Next.js, NestJS, and PostgreSQL products.
            I take machine learning systems—from clinical gradient boosting and
            graph ML to deep RL—from notebook to deployed service.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/web-projects"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
                boxShadow: "var(--shadow-glow)",
              }}
            >
              <span>Explore Web Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/ai-ml"
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <Sparkles
                className="h-4 w-4"
                style={{ color: "var(--accent)" }}
              />
              <span>AI / ML Work</span>
            </Link>

            <ResumeDropdown />
          </div>
        </div>

        {/* Right: Compact At-a-Glance Card */}
        <div className="lg:col-span-5">
          <div
            className="seasonal-surface rounded-2xl border p-5 shadow-2xl sm:p-6"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            {/* Card Header */}
            <div
              className="flex items-center justify-between border-b pb-3.5"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                <span
                  className="font-mono text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  profile.overview
                </span>
              </div>
              <span
                className="rounded-md px-2 py-0.5 font-mono text-[11px]"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                season: {season} ({mode})
              </span>
            </div>

            {/* Key Facts */}
            <div className="mt-4 space-y-3">
              {QUICK_STATS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl border p-2.5"
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.2)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="text-[11px] font-medium uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="truncate text-xs font-medium sm:text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Section Shortcuts */}
            <div
              className="mt-4 grid grid-cols-3 gap-2 border-t pt-3.5"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <Link
                href="/skills"
                className="flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-medium transition-colors hover:bg-white/5"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <Code2 className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Skills
              </Link>
              <Link
                href="/experience"
                className="flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-medium transition-colors hover:bg-white/5"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <Briefcase
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent)" }}
                />
                Experience
              </Link>
              <Link
                href="/certificates"
                className="flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-medium transition-colors hover:bg-white/5"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <Award className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Certs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
