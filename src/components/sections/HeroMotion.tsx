"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

const PANORAMA_PHOTOS = [
  {
    src: "/hero/ESALetterHero.webp",
    alt: "Texas resident relaxing peacefully indoors with an emotional support dog",
  },
  {
    src: "/images/hd/cat-hug.jpg",
    alt: "Emotional support cat offering calm companionship at home",
  },
  {
    src: "/images/hd/dog-portrait.jpg",
    alt: "Supportive canine companion in a bright Texas apartment",
  },
  {
    src: "/images/cozy_living_room_pets.webp",
    alt: "Pets resting safely in a pet-friendly Texas rental living room",
  },
  {
    src: "/images/hd/cat-bandana.jpg",
    alt: "Relaxed indoor emotional support cat in a warm home setting",
  },
  {
    src: "/images/residential_lease_keys.webp",
    alt: "Texas Fair Housing residential lease keys and pet-protected home move-in",
  },
  {
    src: "/images/hd/cat-ginger.jpg",
    alt: "Ginger emotional support cat resting comfortably beside its owner",
  },
  {
    src: "/images/your-rights-esa-bg.webp",
    alt: "Companion animal comfortably at home with Fair Housing protections",
  },
] as const;

// 24 evenly spaced slots (15deg step) divisible by 8 distinct photos -> zero adjacent duplicates
const SLOT_COUNT = 24;
const STEP_DEG = 360 / SLOT_COUNT;
/** Cards inside the initial viewing arc. Mobile keeps this set so the page does not hydrate 24 photos. */
const INITIAL_SLOTS = [22, 23, 0, 1, 2];
const ALL_SLOTS = Array.from({ length: SLOT_COUNT }, (_, index) => index);
const MOBILE_CONFIG: CylinderConfig = { perspective: 500, radius: 1150, zCenter: 450 };

type CylinderConfig = {
  perspective: number;
  radius: number;
  zCenter: number;
};

const DESKTOP_CONFIG: CylinderConfig = {
  perspective: 650,
  radius: 1650,
  zCenter: 700,
};

function getConfigForWidth(width: number): CylinderConfig {
  if (width < 640) {
    return { perspective: 500, radius: 1150, zCenter: 450 };
  }
  if (width < 768) {
    return { perspective: 580, radius: 1420, zCenter: 580 };
  }
  return DESKTOP_CONFIG;
}

function wrapAngleDeg(deg: number): number {
  return ((((deg + 180) % 360) + 360) % 360) - 180;
}

function computeSlotVisuals(angleDeg: number, cfg: CylinderConfig) {
  const a = wrapAngleDeg(angleDeg);
  const absA = Math.abs(a);

  if (absA >= 66) {
    return {
      visible: false,
      transform: "translate3d(-50%, -50%, -2200px)",
      opacity: 0,
      zIndex: 0,
    };
  }

  const rad = (a * Math.PI) / 180;
  const tx = cfg.radius * Math.sin(rad);
  const tz = cfg.zCenter - cfg.radius * Math.cos(rad);
  // Concave inward cylinder: left slots rotate +deg, right slots rotate -deg
  const ry = -a;
  const opacity = absA <= 44 ? 1 : Math.max(0, 1 - (absA - 44) / 22);
  const zIndex = Math.round(1000 + tz);

  return {
    visible: true,
    transform: `translate3d(calc(-50% + ${tx.toFixed(2)}px), -50%, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg)`,
    opacity: Number(opacity.toFixed(3)),
    zIndex,
  };
}

/**
 * Hulio Care-inspired scroll-driven shrink, radius frame, and content fade
 * for the homepage Hero stage. Renders cleanly at full scale (1.0) and full
 * opacity at scrollY = 0, then smoothly condenses over the first 420px of scroll.
 */
export function HeroScrollStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = 420;
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 2);

      const scale = 1 - eased * 0.14; // 1.0 -> 0.86
      const translateY = eased * 28; // 0 -> +28px
      const radius = Math.round(eased * 28); // 0 -> 28px
      const contentOpacity = Math.max(0.16, 1 - eased * 0.84); // 1.0 -> 0.16
      const frameOpacity = Math.min(1, eased * 2.2);

      el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      el.style.borderRadius = `${radius}px`;
      el.style.setProperty("--hero-scroll-opacity", contentOpacity.toFixed(3));
      el.style.boxShadow =
        frameOpacity > 0.04
          ? `0 24px 64px -20px rgba(3, 52, 48, ${(frameOpacity * 0.14).toFixed(3)}), 0 0 0 1px rgba(3, 52, 48, ${(frameOpacity * 0.08).toFixed(3)})`
          : "none";
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="origin-top bg-bg-primary transition-[box-shadow] duration-200 will-change-transform overflow-x-clip"
    >
      {children}
    </div>
  );
}

/**
 * PawCare 3D Concave Panoramic Gallery ("Curved gallery"):
 * Places cards along the inner arc of a continuous 360-degree cylinder so center
 * cards sit deeper while left/right wing cards scale forward and angle inward
 * toward the viewer, continuously orbiting Right-to-Left (~2.2 deg/s).
 */
export function HeroCurvedMarquee() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(false);
  const [slotIndexes, setSlotIndexes] = useState(INITIAL_SLOTS);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const applyAll = (cfg: CylinderConfig) => {
      stage.style.perspective = `${cfg.perspective}px`;
      for (let i = 0; i < SLOT_COUNT; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const v = computeSlotVisuals(i * STEP_DEG, cfg);
        if (!v.visible) {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          el.style.transform = v.transform;
          continue;
        }
        el.style.visibility = "visible";
        el.style.opacity = String(v.opacity);
        el.style.transform = v.transform;
        el.style.zIndex = String(v.zIndex);
      }
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    const getCfg = () => getConfigForWidth(window.innerWidth || 1440);

    applyAll(getCfg());

    const onResize = () => applyAll(getCfg());
    window.addEventListener("resize", onResize, { passive: true });

    // Mobile Lighthouse throttles the CPU 4x. A per-frame style loop on 24 cards
    // becomes a long task every frame, so phones keep a static fan.
    if (reducedMotion.matches || narrow.matches) {
      return () => window.removeEventListener("resize", onResize);
    }

    let stopped = false;
    let idleId = 0;
    let timeoutId = 0;

    const expand = () => {
      if (!stopped) setSlotIndexes(ALL_SLOTS);
    };

    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(expand, { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(expand, 1200);
      }
    };

    const onLoad = () => schedule();
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      stopped = true;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onLoad);
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (slotIndexes.length < SLOT_COUNT) return;
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    if (reducedMotion.matches || narrow.matches) return;

    let offsetDeg = 0;
    let rafId = 0;
    let lastTs = 0;
    let stopped = false;
    const getCfg = () => getConfigForWidth(window.innerWidth || 1440);

    const applyAll = (cfg: CylinderConfig) => {
      stage.style.perspective = `${cfg.perspective}px`;
      for (let i = 0; i < SLOT_COUNT; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const v = computeSlotVisuals(i * STEP_DEG + offsetDeg, cfg);
        el.style.visibility = v.visible ? "visible" : "hidden";
        el.style.opacity = v.visible ? String(v.opacity) : "0";
        el.style.transform = v.transform;
        if (v.visible) el.style.zIndex = String(v.zIndex);
      }
    };

    const tick = (ts: number) => {
      if (stopped) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      const factor = pausedRef.current ? 0.25 : 1;
      offsetDeg = (offsetDeg + -2.25 * factor * dt) % 360;
      applyAll(getCfg());
      rafId = window.requestAnimationFrame(tick);
    };

    applyAll(getCfg());
    rafId = window.requestAnimationFrame(tick);
    const onResize = () => applyAll(getCfg());
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      stopped = true;
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [slotIndexes]);

  return (
    <div
      role="region"
      aria-label="Emotional support animal panorama gallery"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative mx-auto mt-8 w-full max-w-[1480px] overflow-hidden sm:mt-10"
      style={{
        WebkitMaskImage:
          "linear-gradient(270deg, transparent 0%, #000 10%, #000 50%, #000 90%, transparent 100%)",
        maskImage:
          "linear-gradient(270deg, transparent 0%, #000 10%, #000 50%, #000 90%, transparent 100%)",
      }}
    >
      {/* Dual-layer PawCare cream edge fade masks matching #FAF8F4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -bottom-2 left-0 z-30 w-[56px] bg-gradient-to-r from-[#FAF8F4] via-[#FAF8F4]/75 to-transparent sm:w-[88px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -bottom-2 right-0 z-30 w-[56px] bg-gradient-to-l from-[#FAF8F4] via-[#FAF8F4]/75 to-transparent sm:w-[88px]"
      />

      {/* 3D Concave Cylindrical Perspective Stage */}
      <div
        ref={stageRef}
        className="relative h-[230px] w-full sm:h-[300px] md:h-[355px]"
        style={{
          perspective: "500px",
          perspectiveOrigin: "50% 50%",
          transformStyle: "preserve-3d",
        }}
      >
        {slotIndexes.map((i) => {
          const photo = PANORAMA_PHOTOS[i % PANORAMA_PHOTOS.length];
          const initial = computeSlotVisuals(i * STEP_DEG, MOBILE_CONFIG);
          const isPrimaryCenter = wrapAngleDeg(i * STEP_DEG) > -50 && wrapAngleDeg(i * STEP_DEG) < 50;

          return (
            <div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              aria-hidden={!isPrimaryCenter && i >= PANORAMA_PHOTOS.length}
              style={{
                left: "50%",
                top: "50%",
                transform: initial.transform,
                opacity: initial.opacity,
                zIndex: initial.zIndex,
                visibility: initial.visible ? "visible" : "hidden",
                backfaceVisibility: "hidden",
              }}
              className="pointer-events-none absolute h-[380px] w-[290px] overflow-hidden rounded-[20px] bg-white shadow-[0_18px_42px_rgba(3,52,48,0.14)] ring-1 ring-black/5 sm:h-[460px] sm:w-[360px] md:h-[540px] md:w-[420px]"
            >
              <Image
                src={photo.src}
                alt={i < PANORAMA_PHOTOS.length ? photo.alt : ""}
                fill
                quality={95}
                preload={i === 0}
                {...(i === 0
                  ? {}
                  : { loading: "eager" as const, fetchPriority: "low" as const })}
                sizes="(max-width: 639px) 290px, (max-width: 767px) 360px, 420px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
