"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DEFAULT_PROCESS_STEPS, type ProcessStep } from "@/data/process-steps";

/**
 * PawCare split 4/3-step interactive card:
 * Numbered step list on the left cross-fades smoothly with the rounded step photo on the right.
 */
export function ProcessSteps({
  steps = DEFAULT_PROCESS_STEPS,
}: {
  steps?: ProcessStep[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div id="how-it-works" className="scroll-mt-24">
      <section className="relative overflow-hidden bg-neutral-100 section-py">
        <Container className="relative">
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="How Our ESA Evaluation Process Works"
              subhead="From assessment to signed letter, here is a clear, step-by-step look at how licensed Texas therapists review your request."
              align="center"
            />
          </Reveal>

          <Reveal
            delay={100}
            className="mt-10 rounded-[20px] border border-brand-600/35 border-b-[4px] border-b-brand-600 bg-white p-5 shadow-card sm:mt-12 sm:p-8 lg:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <ol className="divide-y divide-brand-100">
                {steps.map((step, i) => {
                  const isActive = activeIndex === i;
                  const stepNum = String(i + 1).padStart(2, "0");

                  return (
                    <li key={step.title} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(i)}
                        onMouseEnter={() => setActiveIndex(i)}
                        aria-pressed={isActive}
                        className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "border-brand-200 bg-brand-50/75 shadow-xs"
                            : "border-transparent bg-transparent hover:bg-neutral-50"
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 flex-none items-center justify-center rounded-full font-ui text-sm font-bold transition-all duration-300 ${
                            isActive
                              ? "scale-105 bg-brand-600 text-white shadow-sm"
                              : "bg-brand-100 text-brand-700 group-hover:bg-brand-600 group-hover:text-white"
                          }`}
                        >
                          {stepNum}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-h3 text-neutral-900 transition-colors group-hover:text-brand-600">
                            {step.title}
                          </h3>
                          <p className="text-body mt-1.5 text-neutral-500">
                            {step.description}
                          </p>
                        </div>

                        <svg
                          className={`mt-1.5 h-5 w-5 flex-none transition-all duration-300 ${
                            isActive
                              ? "translate-x-0 text-brand-600 opacity-100"
                              : "-translate-x-1 text-neutral-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }`}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* Cross-fading step photography */}
              <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-brand-200 bg-neutral-100 shadow-photo">
                {steps.map((step, i) => {
                  const isActive = activeIndex === i;
                  if (!step.image) return null;
                  return (
                    <div
                      key={step.title}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-500 ease-out ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "pointer-events-none scale-[1.03] opacity-0"
                      }`}
                    >
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/65 via-transparent to-transparent" />
                      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/25 bg-white/92 px-4 py-2.5 backdrop-blur-md">
                        <span className="font-ui text-xs font-bold uppercase tracking-wider text-brand-600">
                          Step {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate font-ui text-sm font-semibold text-neutral-900">
                          {step.title}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
