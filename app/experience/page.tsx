"use client";

import React, { useMemo, useState } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { EXPERIENCES, type ExperienceCategory } from "@/data/experience";

type Filter = "all" | ExperienceCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All Experience" },
  { id: "oasis-path", label: "Oasis Path Inc." },
  { id: "freelance", label: "Freelance" },
];

export default function ExperiencePage() {
  const [filter, setFilter] = useState<Filter>("all");

  const items = useMemo(() => {
    if (filter === "all") return EXPERIENCES;
    return EXPERIENCES.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Filter */}
      <div
        className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div>
          <p
            className="font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color: "var(--accent)" }}
          >
            Work History
          </p>
          <h1
            className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Past Job Experiences
          </h1>
          <p
            className="mt-2 max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Remote SaaS development and production maintenance at Oasis Path
            Inc., alongside freelance full-stack delivery deployed to production.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter work experiences"
          className="inline-flex shrink-0 flex-wrap items-center gap-1 self-start rounded-xl border p-1 sm:self-auto"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: active ? "var(--accent)" : "transparent",
                  color: active
                    ? "var(--accent-contrast)"
                    : "var(--text-muted)",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="relative mt-8 space-y-6 pl-5 sm:pl-7">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-1.5 top-2 w-px sm:left-2.5"
          style={{ backgroundColor: "var(--border-accent)" }}
        />

        {items.map((exp) => (
          <article
            key={exp.id}
            className="seasonal-surface relative rounded-2xl border p-5 shadow-lg sm:p-6"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            {/* Timeline Node Dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[21px] top-7 h-3 w-3 rounded-full border-2 sm:-left-[23px]"
              style={{
                backgroundColor: "var(--accent)",
                borderColor: "var(--bg-base)",
              }}
            />

            {/* Top Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--border-accent)",
                    color: "var(--accent)",
                  }}
                >
                  <Briefcase className="h-3 w-3" />
                  {exp.badge}
                </span>

                <span
                  className="inline-flex items-center gap-1.5 text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Building2
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--accent)" }}
                  />
                  {exp.company}
                </span>

                {exp.companyUrl && (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors hover:bg-white/5"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-muted)",
                    }}
                  >
                    <span>oasispath.ca</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div
                className="flex flex-wrap items-center gap-3 font-mono text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {exp.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {exp.location}
                </span>
              </div>
            </div>

            {/* Role Title & Summary */}
            <h2
              className="mt-3.5 text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              {exp.role}
            </h2>

            <p
              className="mt-2 text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              {exp.summary}
            </p>

            {/* Key Contributions */}
            <ul className="mt-4 space-y-2">
              {exp.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Stack Tags */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border px-2.5 py-0.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.25)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
