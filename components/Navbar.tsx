"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarClock,
  ChevronDown,
  ExternalLink,
  Flower2,
  Leaf,
  Mail,
  Menu,
  Share2,
  Snowflake,
  Sun,
  X,
} from "lucide-react";
import { SEASON_META, useSeason, type Season } from "@/context/SeasonContext";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

const SEASON_OPTIONS: {
  id: Season;
  label: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "winter", label: "Snow", title: "Winter · Snowfall", icon: Snowflake },
  { id: "spring", label: "Spring", title: "Spring · Sakura Blossoms", icon: Flower2 },
  { id: "summer", label: "Summer", title: "Summer · Firefly Dusk", icon: Sun },
  { id: "fall", label: "Fall", title: "Fall · Falling Leaves", icon: Leaf },
];

const NAV_LINKS = [
  { label: "Web Projects", href: "/web-projects" },
  { label: "AI / ML", href: "/ai-ml" },
  { label: "Certificates", href: "/certificates" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
] as const;

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@Majdzed",
    href: "https://github.com/Majdzed",
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "Zeghdar Majd",
    href: "https://www.linkedin.com/in/majd-takai-eddine-zeghdar-5261aa260/",
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "Email",
    handle: "m_zeghdar@estin.dz",
    href: "mailto:m_zeghdar@estin.dz",
    icon: Mail,
    external: false,
  },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { season, mode, realSeason, setSeason, setAutoMode } = useSeason();
  const [socialOpen, setSocialOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const socialRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const updateIndicator = () => {
      const indicator = indicatorRef.current;
      if (!indicator) return;

      const activeLink = linkRefs.current[pathname];
      if (!activeLink) {
        indicator.style.opacity = "0";
        return;
      }

      indicator.style.opacity = "1";
      indicator.style.width = `${activeLink.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        socialRef.current &&
        !socialRef.current.contains(event.target as Node)
      ) {
        setSocialOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenus = () => {
    setSocialOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="relative z-30 w-full px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary navigation"
        className="seasonal-surface mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border px-4 shadow-lg sm:px-6"
        style={{ boxShadow: "var(--shadow-glow)" }}
      >
        {/* Brand / Home link */}
        <Link
          href="/"
          onClick={closeMenus}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-opacity hover:opacity-90"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--border-accent)",
              color: "var(--accent)",
            }}
          >
            MZ
          </span>
          <span
            className="hidden sm:inline"
            style={{ color: "var(--text-primary)" }}
          >
            Majd<span style={{ color: "var(--accent)" }}>.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="relative hidden items-center gap-1 lg:flex">
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 rounded-lg border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: 0,
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--border-accent)",
            }}
          />
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  linkRefs.current[item.href] = el;
                }}
                onClick={closeMenus}
                className="relative z-10 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 hover:bg-white/5"
                style={{
                  color: isActive ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Social Dropdown */}
          <div className="relative" ref={socialRef}>
            <button
              type="button"
              onClick={() => setSocialOpen((prev) => !prev)}
              aria-expanded={socialOpen}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors hover:bg-white/5"
              style={{
                color: socialOpen ? "var(--accent)" : "var(--text-secondary)",
                backgroundColor: socialOpen
                  ? "var(--accent-soft)"
                  : "transparent",
              }}
            >
              <Share2 className="h-3.5 w-3.5" />
              Social
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  socialOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {socialOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-56 rounded-xl border p-1.5 shadow-2xl"
                style={{
                  backgroundColor: "var(--surface-strong)",
                  borderColor: "var(--border-accent)",
                }}
              >
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      onClick={() => setSocialOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-white/5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className="h-4 w-4"
                          style={{ color: "var(--accent)" }}
                        />
                        <span>
                          <span className="block font-medium leading-tight">
                            {social.label}
                          </span>
                          <span
                            className="block text-xs"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {social.handle}
                          </span>
                        </span>
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--text-muted)" }}
                      />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Controls: Season Switcher + Mobile Menu */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Season theme switcher"
            className="flex items-center rounded-xl border p-0.5"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.28)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <button
              type="button"
              onClick={setAutoMode}
              aria-pressed={mode === "auto"}
              title={`Auto-detect real season (currently ${SEASON_META[realSeason].label})`}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-all duration-200"
              style={{
                backgroundColor:
                  mode === "auto" ? "var(--accent-soft)" : "transparent",
                color: mode === "auto" ? "var(--accent)" : "var(--text-muted)",
              }}
            >
              <CalendarClock className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Auto</span>
            </button>

            <span
              aria-hidden="true"
              className="mx-0.5 h-4 w-px"
              style={{ backgroundColor: "var(--border-subtle)" }}
            />

            {SEASON_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isActive = season === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  title={`${option.title} (${SEASON_META[option.id].dateRange})`}
                  onClick={() => setSeason(option.id)}
                  aria-pressed={mode === "manual" && isActive}
                  className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-all duration-200"
                  style={{
                    backgroundColor: isActive ? "var(--accent)" : "transparent",
                    color: isActive
                      ? "var(--accent-contrast)"
                      : "var(--text-muted)",
                  }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className={isActive ? "inline" : "hidden xl:inline"}>
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border lg:hidden"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="mx-auto mt-2 max-w-6xl rounded-2xl border p-3 shadow-2xl lg:hidden"
          style={{
            backgroundColor: "var(--surface-strong)",
            borderColor: "var(--border-accent)",
          }}
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                  style={{
                    color: isActive ? "var(--accent)" : "var(--text-secondary)",
                    backgroundColor: isActive
                      ? "var(--accent-soft)"
                      : "rgba(255,255,255,0.03)",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div
            className="mt-2.5 flex items-center justify-between border-t pt-2.5"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <span
              className="text-xs font-medium uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              Social
            </span>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    onClick={closeMenus}
                    className="flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <Icon
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                    />
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
