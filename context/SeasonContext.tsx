"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Season = "winter" | "spring" | "summer" | "fall";
export type SeasonMode = "auto" | "manual";

export const SEASON_ORDER: Season[] = ["winter", "spring", "summer", "fall"];

interface SeasonMeta {
  id: Season;
  label: string;
  shortLabel: string;
  tagline: string;
  dateRange: string;
}

export const SEASON_META: Record<Season, SeasonMeta> = {
  winter: {
    id: "winter",
    label: "Winter",
    shortLabel: "Snow",
    tagline: "Snowfall Edition",
    dateRange: "Dec 21 – Mar 19",
  },
  spring: {
    id: "spring",
    label: "Spring",
    shortLabel: "Spring",
    tagline: "Sakura Blossom Edition",
    dateRange: "Mar 20 – Jun 20",
  },
  summer: {
    id: "summer",
    label: "Summer",
    shortLabel: "Summer",
    tagline: "Firefly Dusk Edition",
    dateRange: "Jun 21 – Sep 21",
  },
  fall: {
    id: "fall",
    label: "Fall",
    shortLabel: "Fall",
    tagline: "Falling Leaves Edition",
    dateRange: "Sep 22 – Dec 20",
  },
};

function isValidSeason(value: string | null): value is Season {
  return (
    value === "winter" ||
    value === "spring" ||
    value === "summer" ||
    value === "fall"
  );
}

/**
 * Determines the real-world astronomical season for a given date
 * (Northern Hemisphere equinox / solstice boundaries).
 */
export function detectRealSeason(date: Date = new Date()): Season {
  const month = date.getMonth() + 1; // 1..12
  const day = date.getDate(); // 1..31
  const mmdd = month * 100 + day;

  if (mmdd >= 320 && mmdd <= 620) return "spring";
  if (mmdd >= 621 && mmdd <= 921) return "summer";
  if (mmdd >= 922 && mmdd <= 1220) return "fall";
  return "winter";
}

interface SeasonContextValue {
  season: Season;
  mode: SeasonMode;
  realSeason: Season;
  setSeason: (season: Season) => void;
  setAutoMode: () => void;
  cycleSeason: () => void;
  meta: SeasonMeta;
}

const SeasonContext = createContext<SeasonContextValue | null>(null);

const STORAGE_MODE_KEY = "majd-portfolio-season-mode";
const STORAGE_SEASON_KEY = "majd-portfolio-season";
const SEASON_EVENT = "majd-season-change";

function subscribeToSeason(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(SEASON_EVENT, callback);
  window.addEventListener("focus", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SEASON_EVENT, callback);
    window.removeEventListener("focus", callback);
  };
}

function getClientSnapshotString(): string {
  const savedMode = window.localStorage.getItem(STORAGE_MODE_KEY);
  const savedSeason = window.localStorage.getItem(STORAGE_SEASON_KEY);
  const real = detectRealSeason();

  if (savedMode === "manual") {
    if (savedSeason === "autumn") return `manual:fall:${real}`;
    if (isValidSeason(savedSeason)) return `manual:${savedSeason}:${real}`;
  }

  return `auto:${real}:${real}`;
}

function getServerSnapshotString(): string {
  return "auto:winter:winter";
}

function updateFavicon(season: Season) {
  const href = `/favicons/${season}.svg`;
  const existing = document.querySelectorAll<HTMLLinkElement>(
    'link[rel="icon"], link[rel="shortcut icon"]'
  );

  if (existing.length > 0) {
    existing.forEach((link) => {
      link.type = "image/svg+xml";
      link.href = href;
    });
    return;
  }

  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = href;
  document.head.appendChild(link);
}

export function SeasonProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeToSeason,
    getClientSnapshotString,
    getServerSnapshotString
  );

  const [modePart, seasonPart, realPart] = snapshot.split(":");
  const mode: SeasonMode = modePart === "manual" ? "manual" : "auto";
  const season: Season = isValidSeason(seasonPart) ? seasonPart : "winter";
  const realSeason: Season = isValidSeason(realPart) ? realPart : "winter";

  // Keep root HTML attribute and browser favicon synchronized with active season
  useEffect(() => {
    document.documentElement.dataset.season = season;
    updateFavicon(season);
  }, [season]);

  // Periodically check if the real calendar season crossed a boundary while open
  useEffect(() => {
    if (mode !== "auto") return;
    const interval = window.setInterval(() => {
      window.dispatchEvent(new Event(SEASON_EVENT));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, [mode]);

  const setSeason = useCallback((next: Season) => {
    window.localStorage.setItem(STORAGE_MODE_KEY, "manual");
    window.localStorage.setItem(STORAGE_SEASON_KEY, next);
    document.documentElement.dataset.season = next;
    window.dispatchEvent(new Event(SEASON_EVENT));
  }, []);

  const setAutoMode = useCallback(() => {
    const currentReal = detectRealSeason();
    window.localStorage.setItem(STORAGE_MODE_KEY, "auto");
    window.localStorage.removeItem(STORAGE_SEASON_KEY);
    document.documentElement.dataset.season = currentReal;
    window.dispatchEvent(new Event(SEASON_EVENT));
  }, []);

  const cycleSeason = useCallback(() => {
    const idx = SEASON_ORDER.indexOf(season);
    const next = SEASON_ORDER[(idx + 1) % SEASON_ORDER.length];
    setSeason(next);
  }, [season, setSeason]);

  const value = useMemo<SeasonContextValue>(
    () => ({
      season,
      mode,
      realSeason,
      setSeason,
      setAutoMode,
      cycleSeason,
      meta: SEASON_META[season],
    }),
    [season, mode, realSeason, setSeason, setAutoMode, cycleSeason]
  );

  return (
    <SeasonContext.Provider value={value}>{children}</SeasonContext.Provider>
  );
}

export function useSeason(): SeasonContextValue {
  const ctx = useContext(SeasonContext);
  if (!ctx) {
    throw new Error("useSeason must be used within a SeasonProvider");
  }
  return ctx;
}
