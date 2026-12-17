/**
 * Site scripts for farzadrahimi.ir
 *
 * Updates the copyright year and starts the hero particle field.
 * tsParticles slim 4.6.0 (Matteo Bruni, MIT) is loaded first.
 * https://github.com/tsparticles/tsparticles
 */

"use strict";

/** Hero canvas — white pentagons on the blue gradient. */
const HERO_PARTICLES = {
  fullScreen: {
    enable: false,
  },
  background: {
    color: {
      value: "transparent",
    },
  },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: {
      value: 30,
      density: {
        enable: true,
        width: 800,
        height: 800,
      },
    },
    color: {
      value: "#ffffff",
    },
    shape: {
      type: "polygon",
      options: {
        polygon: {
          sides: 5,
        },
      },
    },
    opacity: {
      value: 0.5,
    },
    size: {
      value: {
        min: 1,
        max: 3,
      },
    },
    links: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 4,
      random: true,
      outModes: {
        default: "out",
      },
    },
  },
  interactivity: {
    detectsOn: "canvas",
    events: {
      onHover: {
        enable: false,
      },
      onClick: {
        enable: true,
        mode: "push",
      },
      resize: {
        enable: true,
      },
    },
    modes: {
      push: {
        quantity: 4,
      },
    },
  },
};

/**
 * Fill #current-year with the visitor's local calendar year.
 */
function setCopyrightYear() {
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Start tsParticles on #hero unless the user prefers reduced motion.
 * fullScreen is off so the canvas stays inside .hero.
 */
async function initHeroParticles() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    return;
  }

  const engine = window.tsParticles;
  const loadSlim = window.loadSlim;

  if (!engine || typeof engine.load !== "function") {
    return;
  }

  if (typeof loadSlim === "function") {
    await loadSlim(engine);
  }

  await engine.load({
    id: "hero",
    options: HERO_PARTICLES,
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setCopyrightYear();
  initHeroParticles();
});
