"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CASCADE_STEPS = [
  {
    step: "Step 01",
    title: "Complete Your Intake",
    description:
      "Share your emotional support history and Texas living situation online in under 10 minutes.",
    image: "/images/cozy_living_room_pets.webp",
    alt: "Dog and cat resting comfortably in a Texas living room",
  },
  {
    step: "Step 02",
    title: "Licensed Clinical Review",
    description:
      "A Texas-licensed mental health clinician personally evaluates your clinical need for an ESA.",
    image: "/images/hd/doc-sign.jpg",
    alt: "Licensed healthcare clinician completing clinical ESA evaluation paperwork",
  },
  {
    step: "Step 03",
    title: "Housing-Ready Letter",
    description:
      "Receive your signed Fair Housing ESA recommendation within 24–48 hours, with ongoing renewal support.",
    image: "/images/hd/home-keys.jpg",
    alt: "Home keys on a table representing Texas tenant housing peace of mind",
  },
] as const;

const DESKTOP_PHASES: readonly { start: number; end: number; offsetPx: number; startOpacity: number }[] = [
  { start: 0.0, end: 0.3, offsetPx: 140, startOpacity: 0.35 },
  { start: 0.18, end: 0.58, offsetPx: 360, startOpacity: 0.2 },
  { start: 0.42, end: 0.84, offsetPx: 460, startOpacity: 0.15 },
];

/**
 * Hulio Care "Get peace of mind in 3 simple steps" showcase.
 * On desktop/tablet with motion enabled, uses a sticky scroll runway so the heading
 * stays pinned while Cards 1 -> 2 -> 3 glide up sequentially from below the fold
 * before sitting level together. Falls back cleanly on mobile and reduced-motion.
 */
export function SimpleStepsCascade() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    const resetCards = () => {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.transform = "translate3d(0, 0, 0)";
        card.style.opacity = "1";
      });
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      resetCards();
      return;
    }

    let rafId = 0;

    const updatePositions = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const isDesktop = window.innerWidth >= 768;

      if (!isDesktop) {
        // Mobile vertical stack: individual viewport entry without empty runway height
        cardRefs.current.forEach((card) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const startY = vh * 0.94;
          const endY = vh * 0.56;
          const raw = (startY - rect.top) / Math.max(startY - endY, 1);
          const t = Math.min(Math.max(raw, 0), 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const ty = (1 - eased) * 40;
          const op = 0.65 + eased * 0.35;
          card.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
          card.style.opacity = op.toFixed(3);
        });
        return;
      }

      const rect = runway.getBoundingClientRect();
      const approach = vh * 0.65;
      const pinTravel = Math.max(runway.offsetHeight - vh, 1);
      const totalTravel = approach + pinTravel;
      const overall = Math.min(Math.max((approach - rect.top) / totalTravel, 0), 1);

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const phase = DESKTOP_PHASES[idx];
        const local = Math.min(
          Math.max((overall - phase.start) / Math.max(phase.end - phase.start, 0.01), 0),
          1,
        );
        const eased = 1 - Math.pow(1 - local, 3);
        const ty = (1 - eased) * phase.offsetPx;
        const opacity = phase.startOpacity + eased * (1 - phase.startOpacity);

        card.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        card.style.opacity = opacity.toFixed(3);
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePositions);
      }
    };

    updatePositions();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={runwayRef}
      className="relative bg-white motion-safe:md:h-[195vh]"
    >
      <div className="overflow-x-clip bg-white py-12 sm:py-16 md:flex md:min-h-[calc(100vh-76px)] md:flex-col md:justify-start md:pt-12 motion-safe:md:sticky motion-safe:md:top-[76px]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title={
                <>
                  Get peace of mind in{" "}
                  <span className="text-brand-600">3 simple steps</span>
                </>
              }
              subhead="Stay protected under Texas and federal housing rules with clinician-led evaluation and clear turnaround."
              align="center"
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
            {CASCADE_STEPS.map((item, idx) => (
              <div
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="group relative aspect-[4/4.45] overflow-hidden rounded-[22px] bg-brand-950 shadow-card transition-[box-shadow] duration-300 hover:shadow-card-hover will-change-transform"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 767px) 92vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5"
                />
                <div className="relative flex h-full flex-col justify-between p-6 text-white">
                  <span className="inline-flex w-fit items-center rounded-full border border-white/25 bg-black/30 px-3 py-1 font-ui text-xs font-semibold tracking-wide text-brand-100 backdrop-blur-md">
                    {item.step}
                  </span>

                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/90">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
