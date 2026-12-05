"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Cpu, ExternalLink } from "lucide-react";
import { AI_ML_PROJECTS, type AiMlProject } from "@/data/projects";
import { GithubIcon } from "@/components/Icons";

type DomainFilter = "all" | AiMlProject["domain"];

const DOMAIN_FILTERS: { id: DomainFilter; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "Clinical ML", label: "Clinical ML" },
  { id: "Computer Vision", label: "Computer Vision" },
  { id: "Deep RL", label: "Deep RL" },
  { id: "Graph ML", label: "Graph ML" },
];

export default function AiMlPage() {
  const [domain, setDomain] = useState<DomainFilter>("all");

  const projects = useMemo(() => {
    if (domain === "all") return AI_ML_PROJECTS;
    return AI_ML_PROJECTS.filter((project) => project.domain === domain);
  }, [domain]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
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
            Machine Learning &amp; Data Science
          </p>
          <h1
            className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            AI / ML Engineering
          </h1>
          <p
            className="mt-2 max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            End-to-end machine learning systems spanning clinical risk
            prediction, deep reinforcement learning agents, and full-stack graph
            analytics platforms.
          </p>
        </div>

        {/* Domain Pills */}
        <div
          role="group"
          aria-label="Filter AI and ML projects"
          className="inline-flex shrink-0 flex-wrap items-center gap-1 self-start rounded-xl border p-1 sm:self-auto"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {DOMAIN_FILTERS.map((item) => {
            const active = domain === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDomain(item.id)}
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

      {/* AI / ML Project Cards */}
      <div className="mt-6 space-y-5">
        {projects.map((project) => (
          <article
            key={project.id}
            className="seasonal-surface rounded-2xl border p-5 shadow-lg sm:p-6"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Main Info */}
              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--border-accent)",
                        color: "var(--accent)",
                      }}
                    >
                      <Cpu className="h-3.5 w-3.5" />
                      {project.domain}
                    </span>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/5"
                      style={{
                        borderColor: "var(--border-accent)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <GithubIcon
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--accent)" }}
                      />
                      <span>View Repository</span>
                      <ExternalLink
                        className="h-3 w-3"
                        style={{ color: "var(--text-muted)" }}
                      />
                    </a>
                  </div>

                  <h2
                    className="mt-3 text-xl font-bold tracking-tight sm:text-2xl"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.title}
                  </h2>

                  <p
                    className="mt-2.5 text-sm leading-relaxed sm:text-base"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.summary}
                  </p>

                  {/* Key Engineering Highlights */}
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((point) => (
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
                </div>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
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
              </div>

              {/* Metrics Column */}
              <div className="flex flex-col justify-center gap-3 lg:col-span-4">
                <p
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  Key Benchmarks
                </p>
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.24)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <p
                      className="text-xl font-bold font-mono sm:text-2xl"
                      style={{ color: "var(--accent)" }}
                    >
                      {metric.value}
                    </p>
                    <p
                      className="mt-0.5 text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
