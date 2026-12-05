"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Season = "winter" | "autumn";

interface SeasonMeta {
  id: Season;
  label: string;
  tagline: string;
  ambientLabel: string;
}

export const SEASON_META: Record<Season, SeasonMeta> = {
  winter: {
    id: "winter",
    label: "Winter",
    tagline: "Snowfall Edition",
    ambientLabel: "Crisp snowfall · Frost palette",
  },
  autumn: {
    id: "autumn",
    label: "Autumn",
    tagline: "Falling Leaves Edition",
    ambientLabel: "Drifting leaves · Amber palette",
  },
};

function detectSeasonFromDate(date: Date = new Date()): Season {
  const month = date.getMonth(); // 0 = Jan, 8 = Sep, 10 = Nov
  if (month >= 8 && month <= 10) {
    return "autumn";
  }
  return "winter";
}

interface SeasonContextValue {
  season: Season;
  setSeason: (season: Season) => void;
  toggleSeason: () => void;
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
  if (saved === "winter" || saved === "autumn") {
    return saved;
  }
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

  const toggleSeason = useCallback(() => {
    setSeason(season === "winter" ? "autumn" : "winter");
  }, [season, setSeason]);

  const value = useMemo<SeasonContextValue>(
    () => ({
      season,
      setSeason,
      toggleSeason,
      meta: SEASON_META[season],
    }),
    [season, setSeason, toggleSeason]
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
