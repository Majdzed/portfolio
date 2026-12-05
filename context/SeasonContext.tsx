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

export const SEASON_ORDER: Season[] = ["winter", "spring", "summer", "fall"];

interface SeasonMeta {
  id: Season;
  label: string;
  shortLabel: string;
  tagline: string;
}

export const SEASON_META: Record<Season, SeasonMeta> = {
  winter: {
    id: "winter",
    label: "Winter",
    shortLabel: "Snow",
    tagline: "Snowfall Edition",
  },
  spring: {
    id: "spring",
    label: "Spring",
    shortLabel: "Spring",
    tagline: "Sakura Blossom Edition",
  },
  summer: {
    id: "summer",
    label: "Summer",
    shortLabel: "Summer",
    tagline: "Firefly Dusk Edition",
  },
  fall: {
    id: "fall",
    label: "Fall",
    shortLabel: "Fall",
    tagline: "Falling Leaves Edition",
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

function detectSeasonFromDate(date: Date = new Date()): Season {
  const month = date.getMonth(); // 0 = Jan ... 11 = Dec
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "fall";
  return "winter";
}

interface SeasonContextValue {
  season: Season;
  setSeason: (season: Season) => void;
  cycleSeason: () => void;
  meta: SeasonMeta;
}

const SeasonContext = createContext<SeasonContextValue | null>(null);

const STORAGE_KEY = "majd-portfolio-season";
const SEASON_EVENT = "majd-season-change";

function subscribeToSeason(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(SEASON_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SEASON_EVENT, callback);
  };
}

function getClientSeasonSnapshot(): Season {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "autumn") return "fall";
  if (isValidSeason(saved)) return saved;
  return detectSeasonFromDate();
}

function getServerSeasonSnapshot(): Season {
  return "winter";
}

export function SeasonProvider({ children }: { children: React.ReactNode }) {
  const season = useSyncExternalStore(
    subscribeToSeason,
    getClientSeasonSnapshot,
    getServerSeasonSnapshot
  );

  // Keep the root HTML attribute synced with the active season
  useEffect(() => {
    document.documentElement.dataset.season = season;
  }, [season]);

  const setSeason = useCallback((next: Season) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.dataset.season = next;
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
      setSeason,
      cycleSeason,
      meta: SEASON_META[season],
    }),
    [season, setSeason, cycleSeason]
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
