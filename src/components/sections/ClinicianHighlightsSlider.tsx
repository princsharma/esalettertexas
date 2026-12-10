"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM } from "@/data/team";

/**
 * Hulio Care signature Mint (#EFFAE8) split slider + PawCare continuous clinical standards strip,
 * featuring real clinical philosophies from TEAM (`src/data/team.ts`).
 */
export function ClinicianHighlightsSlider() {
  const [active, setActive] = useState(0);
  const total = TEAM.length;

  const prev = () => setActive((c) => (c - 1 + total) % total);
  const next = () => setActive((c) => (c + 1) % total);
  const member = TEAM[active];

  return (
    <section className="relative overflow-hidden bg-brand-50 section-py">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Clinical Standards"
              title="Real Clinicians. Real Housing Standards."
              subhead="Our licensed network pairs compassionate telehealth access with chart-defensible Texas evaluations."
            />
          </Reveal>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous clinician statement"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-400 bg-white text-brand-600 transition-all duration-200 hover:-translate-x-0.5 hover:bg-brand-600 hover:text-white cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next clinician statement"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-400 bg-white text-brand-600 transition-all duration-200 hover:translate-x-0.5 hover:bg-brand-600 hover:text-white cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <div className="ml-2 flex items-center gap-1.5">
              {TEAM.map((m, i) => (
                <button
                  key={m.slug}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show statement from ${m.name}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === active ? "w-6 bg-brand-600" : "w-2.5 bg-brand-200 hover:bg-brand-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Hulio Mint split white card with green hairline border */}
        <Reveal delay={100}>
          <div className="mt-8 overflow-hidden rounded-[20px] border border-brand-200 bg-white shadow-card">
            <div className="grid items-stretch md:grid-cols-[0.8fr_1.2fr]">
              <div className="relative min-h-[260px] bg-neutral-100 md:min-h-[320px]">
                <Image
                  key={member.image}
                  src={member.image}
                  alt={member.name}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover object-top transition-opacity duration-500"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <blockquote className="font-ui text-xl font-semibold leading-snug text-neutral-950 sm:text-2xl">
                  &ldquo;{member.philosophy}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-100 pt-5">
                  <div>
                    <p className="font-ui text-base font-bold text-neutral-900">
                      {member.name}, {member.credential}
                    </p>
                    <p className="text-sm text-neutral-400">
                      {member.roleTitle} · {member.license.experience} experience
                    </p>
                  </div>

                  <Link
                    href={`/about-our-therapists/${member.slug}/`}
                    className="inline-flex items-center gap-1.5 rounded-[12px] border border-brand-200 bg-brand-50 px-4 py-2 font-ui text-xs font-semibold text-brand-700 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white sm:text-sm"
                  >
                    <span>Clinician credentials</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
