"use client";

import React, { useMemo, useState } from "react";
import {
  Cpu,
  Database,
  Layers,
  Layout,
  Server,
  Share2,
  ShieldCheck,
  Trees,
} from "lucide-react";
import {
  SiDocker,
  SiFastapi,
  SiGit,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenaigym,
  SiPostgresql,
  SiPwa,
  SiPytorch,
  SiScikitlearn,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  SKILL_GROUPS,
  type SkillCategoryId,
  type SkillGroup,
  type SkillIconKey,
} from "@/data/skills";

type GroupFilter = "all" | SkillCategoryId;

const GROUP_FILTERS: { id: GroupFilter; label: string }[] = [
  { id: "all", label: "All Areas" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "data-devops", label: "Data & DevOps" },
];

const GROUP_ICONS: Record<
  SkillCategoryId,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  "ai-ml": Cpu,
  frontend: Layout,
  backend: Server,
  "data-devops": Database,
};

const SKILL_ICONS: Record<
  SkillIconKey,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  pytorch: SiPytorch,
  xgboost: Trees,
  rl: SiOpenaigym,
  graph: Share2,
  sklearn: SiScikitlearn,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  pwa: SiPwa,
  nestjs: SiNestjs,
  fastapi: SiFastapi,
  nodejs: SiNodedotjs,
  rbac: ShieldCheck,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  docker: SiDocker,
  git: SiGit,
};

export default function SkillsPage() {
  const [activeGroup, setActiveGroup] = useState<GroupFilter>("all");

  const groups: SkillGroup[] = useMemo(() => {
    if (activeGroup === "all") return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.id === activeGroup);
  }, [activeGroup]);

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
            Project-Driven Capabilities
          </p>
          <h1
            className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Skills &amp; Tech Stack
          </h1>
          <p
            className="mt-2 max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Technologies and engineering practices used across my production
            SaaS work, full-stack web apps, and machine learning projects.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter skill categories"
          className="inline-flex shrink-0 flex-wrap items-center gap-1 self-start rounded-xl border p-1 sm:self-auto"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {GROUP_FILTERS.map((item) => {
            const active = activeGroup === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveGroup(item.id)}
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

      {/* Skill Groups */}
      <div className="mt-6 space-y-8">
        {groups.map((group) => {
          const GroupIcon = GROUP_ICONS[group.id];
          return (
            <div key={group.id} className="space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--border-accent)",
                    color: "var(--accent)",
                  }}
                >
                  <GroupIcon className="h-4 w-4" />
                </div>
                <div>
                  <h2
                    className="text-lg font-bold sm:text-xl"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {group.title}
                  </h2>
                  <p
                    className="text-xs sm:text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.skills.map((skill) => {
                  const SkillIcon = SKILL_ICONS[skill.iconKey];
                  return (
                    <article
                      key={skill.name}
                      className="seasonal-surface flex flex-col justify-between rounded-2xl border p-4 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 sm:p-5"
                      style={{ boxShadow: "var(--shadow-glow)" }}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                              style={{
                                backgroundColor: "var(--accent-soft)",
                                borderColor: "var(--border-accent)",
                                color: "var(--accent)",
                              }}
                            >
                              <SkillIcon className="h-4 w-4" />
                            </div>
                            <h3
                              className="text-base font-semibold leading-snug"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {skill.name}
                            </h3>
                          </div>
                          <span
                            className="shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium"
                            style={{
                              backgroundColor:
                                skill.level === "Core"
                                  ? "var(--accent-soft)"
                                  : "rgba(0,0,0,0.25)",
                              borderColor:
                                skill.level === "Core"
                                  ? "var(--border-accent)"
                                  : "var(--border-subtle)",
                              color:
                                skill.level === "Core"
                                  ? "var(--accent)"
                                  : "var(--text-muted)",
                            }}
                          >
                            {skill.level}
                          </span>
                        </div>

                        <p
                          className="mt-2.5 text-xs leading-relaxed sm:text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {skill.detail}
                        </p>
                      </div>

                      <div
                        className="mt-4 flex flex-wrap items-center gap-1.5 border-t pt-3"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <Layers
                          className="mr-0.5 h-3 w-3 shrink-0"
                          style={{ color: "var(--accent)" }}
                        />
                        {skill.projects.map((proj) => (
                          <span
                            key={proj}
                            className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                            style={{
                              backgroundColor: "rgba(0, 0, 0, 0.24)",
                              borderColor: "var(--border-subtle)",
                              color: "var(--text-muted)",
                            }}
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
