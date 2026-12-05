"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, Globe, Lock } from "lucide-react";
import { WEB_PROJECTS, type WebProject } from "@/data/projects";
import { GithubIcon } from "@/components/Icons";

type Filter = "all" | WebProject["category"];

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "public", label: "Live / Public" },
  { id: "private", label: "Production / Private" },
];

export default function WebProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const projects = useMemo(() => {
    if (filter === "all") return WEB_PROJECTS;
    return WEB_PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Filter Bar */}
      <div className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end" style={{ borderColor: "var(--border-subtle)" }}>
        <div>
          <p
            className="font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color: "var(--accent)" }}
          >
            Full-Stack Engineering
          </p>
          <h1
            className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Web Projects
          </h1>
          <p
            className="mt-2 max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Production SaaS systems, client platforms, and public web apps built
            with Next.js, NestJS, Express, FastAPI, PostgreSQL, and MongoDB.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter web projects"
          className="inline-flex shrink-0 items-center gap-1 self-start rounded-xl border p-1 sm:self-auto"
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

      {/* Projects Grid */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="seasonal-surface flex flex-col justify-between rounded-2xl border p-5 shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            <div>
              {/* Status Badge */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--border-accent)",
                    color: "var(--accent)",
                  }}
                >
                  {project.category === "public" ? (
                    <Globe className="h-3 w-3" />
                  ) : (
                    <Lock className="h-3 w-3" />
                  )}
                  {project.statusLabel}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h2
                className="mt-3.5 text-xl font-bold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </h2>
              <p
                className="mt-0.5 text-xs font-medium"
                style={{ color: "var(--accent)" }}
              >
                {project.subtitle}
              </p>

              {/* Description */}
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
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

            {/* Footer Actions */}
            <div
              className="mt-5 flex flex-wrap items-center gap-2.5 border-t pt-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                  }}
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <GithubIcon
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--accent)" }}
                  />
                  <span>Source Code</span>
                </a>
              )}

              {!project.liveUrl && !project.repoUrl && (
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-mono"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Lock className="h-3.5 w-3.5" />
                  Private client / company codebase
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
