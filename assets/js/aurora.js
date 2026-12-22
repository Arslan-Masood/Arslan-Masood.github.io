/**
 * Nordic Lights (Aurora Borealis / Revontulet) Ambient Background
 *
 * Renders two GPU-composited layers across all pages:
 * 1. Crisp pinpoint twinkling Nordic stars (`aurora-stars`)
 * 2. Silky blurred undulating aurora curtains (`aurora-curtains`) with vertical
 *    magnetic-field ray striations in emerald, arctic cyan, and polar violet.
 *
 * Adapts to Dark ("Nordic Night") and Light ("Arctic Daylight") themes,
 * pauses when the browser tab is hidden, and hides cleanly when printing.
 */
(function () {
  "use strict";

  const profile = window.SITE_DATA && window.SITE_DATA.profile;
  if (profile && profile.auroraBackground === false) return;

  const stage = document.createElement("div");
  stage.className = "aurora-stage";
  stage.setAttribute("aria-hidden", "true");

  const backdrop = document.createElement("div");
  backdrop.className = "aurora-backdrop";

  const starsCanvas = document.createElement("canvas");
  starsCanvas.className = "aurora-stars";

  const auroraCanvas = document.createElement("canvas");
  auroraCanvas.className = "aurora-canvas";

  stage.appendChild(backdrop);
  stage.appendChild(starsCanvas);
  stage.appendChild(auroraCanvas);
  document.body.prepend(stage);
  document.body.classList.add("has-aurora-bg");

  const sCtx = starsCanvas.getContext("2d");
  const aCtx = auroraCanvas.getContext("2d");
  if (!sCtx || !aCtx) return;

  let width = 0;
  let height = 0;
  let stars = [];

  function initStars() {
    const count = Math.min(130, Math.floor((width * height) / 12000));
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.82),
        r: Math.random() * 1.15 + 0.35,
        alpha: Math.random() * 0.6 + 0.18,
        speed: Math.random() * 1.1 + 0.35,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function resize() {
    const starDpr = Math.min(window.devicePixelRatio || 1, 2);
    // Lower internal resolution for the blurred aurora curtains = faster & silkier
    const auroraScale = 0.6;

    width = window.innerWidth;
    height = window.innerHeight;

    starsCanvas.width = Math.floor(width * starDpr);
    starsCanvas.height = Math.floor(height * starDpr);
    sCtx.setTransform(starDpr, 0, 0, starDpr, 0, 0);

    auroraCanvas.width = Math.floor(width * auroraScale);
    auroraCanvas.height = Math.floor(height * auroraScale);
    aCtx.setTransform(auroraScale, 0, 0, auroraScale, 0, 0);

    initStars();
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();

  const CURTAINS = [
    {
      baseY: 0.25,
      amp1: 48,
      amp2: 24,
      freq1: 0.0021,
      freq2: 0.0049,
      speed1: 0.45,
      speed2: -0.72,
      curtainHeight: 290,
      darkColors: [
        [0, "rgba(139, 92, 246, 0)"],
        [0.24, "rgba(139, 92, 246, 0.16)"],
        [0.6, "rgba(34, 211, 238, 0.28)"],
        [0.85, "rgba(52, 211, 153, 0.42)"],
        [1, "rgba(16, 185, 129, 0)"]
      ],
      lightColors: [
        [0, "rgba(139, 92, 246, 0)"],
        [0.28, "rgba(139, 92, 246, 0.13)"],
        [0.64, "rgba(14, 165, 233, 0.20)"],
        [0.88, "rgba(16, 185, 129, 0.26)"],
        [1, "rgba(16, 185, 129, 0)"]
      ]
    },
    {
      baseY: 0.4,
      amp1: 60,
      amp2: 28,
      freq1: 0.0016,
      freq2: 0.0041,
      speed1: -0.36,
      speed2: 0.58,
      curtainHeight: 320,
      darkColors: [
        [0, "rgba(168, 85, 247, 0)"],
        [0.28, "rgba(56, 189, 248, 0.16)"],
        [0.68, "rgba(52, 211, 153, 0.36)"],
        [0.88, "rgba(110, 231, 183, 0.46)"],
        [1, "rgba(52, 211, 153, 0)"]
      ],
      lightColors: [
        [0, "rgba(99, 102, 241, 0)"],
        [0.3, "rgba(56, 189, 248, 0.14)"],
        [0.7, "rgba(16, 185, 129, 0.23)"],
        [0.9, "rgba(5, 150, 105, 0.26)"],
        [1, "rgba(16, 185, 129, 0)"]
      ]
    },
    {
      baseY: 0.15,
      amp1: 36,
      amp2: 18,
      freq1: 0.0027,
      freq2: 0.006,
      speed1: 0.3,
      speed2: 0.5,
      curtainHeight: 230,
      darkColors: [
        [0, "rgba(217, 70, 239, 0)"],
        [0.36, "rgba(192, 132, 252, 0.18)"],
        [0.76, "rgba(45, 212, 191, 0.26)"],
        [1, "rgba(45, 212, 191, 0)"]
      ],
      lightColors: [
        [0, "rgba(192, 132, 252, 0)"],
        [0.4, "rgba(168, 85, 247, 0.12)"],
        [0.78, "rgba(20, 184, 166, 0.18)"],
        [1, "rgba(20, 184, 166, 0)"]
      ]
    }
  ];

  function drawFrame(timeMs) {
    // Calm peripheral motion (~0.65x) to prevent magnocellular visual fatigue while reading
    const t = timeMs * 0.00065;
    const isDark =
      (document.documentElement.getAttribute("data-theme") || "dark") === "dark";

    sCtx.clearRect(0, 0, width, height);
    aCtx.clearRect(0, 0, width, height);

    if (isDark) {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        sCtx.fillStyle = `rgba(226, 238, 255, ${(s.alpha * twinkle).toFixed(3)})`;
        sCtx.beginPath();
        sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        sCtx.fill();
      }
    }

    aCtx.save();
    aCtx.globalCompositeOperation = isDark ? "lighter" : "source-over";

    const step = 20;
    for (let c = 0; c < CURTAINS.length; c++) {
      const cfg = CURTAINS[c];
      const stops = isDark ? cfg.darkColors : cfg.lightColors;

      for (let x = -step; x <= width + step; x += step) {
        const waveY =
          height * cfg.baseY +
          Math.sin(x * cfg.freq1 + t * cfg.speed1) * cfg.amp1 +
          Math.cos(x * cfg.freq2 + t * cfg.speed2) * cfg.amp2;

        const rayPulse =
          0.56 +
          0.44 *
            Math.sin(x * 0.018 + t * (0.9 + c * 0.25)) *
            Math.cos(x * 0.0075 - t * 0.48);

        const h = cfg.curtainHeight * (0.8 + 0.32 * rayPulse);
        const topY = waveY - h * 0.68;

        const grad = aCtx.createLinearGradient(x, topY, x, topY + h);
        for (let s = 0; s < stops.length; s++) {
          grad.addColorStop(stops[s][0], stops[s][1]);
        }

        aCtx.globalAlpha = Math.max(0.2, Math.min(1, rayPulse));
        aCtx.fillStyle = grad;
        aCtx.fillRect(x, topY, step + 10, h);
      }
    }

    aCtx.restore();
  }

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let rafId = null;
  function tick(now) {
    drawFrame(now);
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!prefersReduced && !rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  });

  rafId = window.requestAnimationFrame(tick);
})();
