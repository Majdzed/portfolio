"use client";

import React, { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { useSeason, type Season } from "@/context/SeasonContext";

// Module-level stable registrar required by @tsparticles/react v4 ParticlesProvider
const initParticlesEngineOnce = async (engine: Engine): Promise<void> => {
  await loadSlim(engine);
};

const SEASON_PARTICLE_OPTIONS: Record<Season, ISourceOptions> = {
  winter: {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    detectRetina: true,
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: true,
          mode: "repulse",
        },
        resize: { enable: true },
      },
      modes: {
        repulse: {
          distance: 90,
          duration: 0.4,
          speed: 0.5,
        },
      },
    },
    particles: {
      color: {
        value: ["#ffffff", "#e0f2fe", "#bae6fd"],
      },
      move: {
        direction: "bottom",
        enable: true,
        outModes: { default: "out" },
        random: true,
        speed: { min: 0.8, max: 2.2 },
        straight: false,
      },
      number: {
        density: { enable: true, width: 1200, height: 800 },
        value: 100,
      },
      opacity: {
        value: { min: 0.18, max: 0.75 },
        animation: { enable: true, speed: 0.6, sync: false },
      },
      shape: { type: "circle" },
      size: { value: { min: 1.5, max: 4.2 } },
    },
  },

  spring: {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    detectRetina: true,
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: true,
          mode: "repulse",
        },
        resize: { enable: true },
      },
      modes: {
        repulse: {
          distance: 95,
          duration: 0.45,
          speed: 0.5,
        },
      },
    },
    particles: {
      move: {
        direction: "bottom-left",
        enable: true,
        outModes: { default: "out" },
        random: true,
        speed: { min: 0.9, max: 2.1 },
        straight: false,
      },
      number: {
        density: { enable: true, width: 1200, height: 800 },
        value: 44,
      },
      opacity: {
        value: { min: 0.45, max: 0.85 },
      },
      rotate: {
        value: { min: 0, max: 360 },
        direction: "random",
        animation: { enable: true, speed: 3.5, sync: false },
      },
      shape: {
        type: "image",
        options: {
          image: [
            {
              src: "/particles/sakura-petal-1.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
            {
              src: "/particles/sakura-petal-2.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
            {
              src: "/particles/sakura-blossom.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
          ],
        },
      },
      size: { value: { min: 7, max: 14 } },
    },
  },

  summer: {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    detectRetina: true,
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: true,
          mode: "bubble",
        },
        resize: { enable: true },
      },
      modes: {
        bubble: {
          distance: 130,
          duration: 1.2,
          opacity: 0.95,
          size: 7,
        },
      },
    },
    particles: {
      move: {
        direction: "top",
        enable: true,
        outModes: { default: "out" },
        random: true,
        speed: { min: 0.35, max: 1.05 },
        straight: false,
      },
      number: {
        density: { enable: true, width: 1200, height: 800 },
        value: 56,
      },
      opacity: {
        value: { min: 0.15, max: 0.95 },
        animation: {
          enable: true,
          speed: 1.4,
          sync: false,
        },
      },
      shape: {
        type: "image",
        options: {
          image: [
            {
              src: "/particles/firefly-gold.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
            {
              src: "/particles/firefly-mint.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
          ],
        },
      },
      size: {
        value: { min: 6, max: 13 },
        animation: {
          enable: true,
          speed: 1.8,
          sync: false,
        },
      },
    },
  },

  fall: {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    detectRetina: true,
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: true,
          mode: "repulse",
        },
        resize: { enable: true },
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 0.5,
          speed: 0.6,
        },
      },
    },
    particles: {
      move: {
        direction: "bottom-right",
        enable: true,
        outModes: { default: "out" },
        random: true,
        speed: { min: 1.1, max: 2.5 },
        straight: false,
      },
      number: {
        density: { enable: true, width: 1200, height: 800 },
        value: 38,
      },
      opacity: {
        value: { min: 0.45, max: 0.82 },
      },
      rotate: {
        value: { min: 0, max: 360 },
        direction: "random",
        animation: { enable: true, speed: 4, sync: false },
      },
      shape: {
        type: "image",
        options: {
          image: [
            {
              src: "/particles/leaf-maple.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
            {
              src: "/particles/leaf-crimson.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
            {
              src: "/particles/leaf-oak.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
            {
              src: "/particles/leaf-amber.svg",
              width: 64,
              height: 64,
              replaceColor: false,
            },
          ],
        },
      },
      size: { value: { min: 9, max: 16 } },
    },
  },
};

export default function SeasonalParticles() {
  const { season } = useSeason();

  const options = useMemo(() => SEASON_PARTICLE_OPTIONS[season], [season]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
    >
      <ParticlesProvider init={initParticlesEngineOnce}>
        <Particles
          id={`seasonal-particles-${season}`}
          key={season}
          options={options}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
          }}
        />
      </ParticlesProvider>
    </div>
  );
}
