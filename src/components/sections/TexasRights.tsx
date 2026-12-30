"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const RIGHTS_CARDS = [
  {
    href: "/rights/",
    label: "Your Rights Overview",
    eyebrow: "Texas Renter Protections",
    description:
      "A plain-language summary of what federal and Texas law protect for renters with emotional support animals.",
    image: "/images/your-rights-esa-bg.webp",
  },
  {
    href: "/rights/fair-housing-act/",
    label: "Fair Housing Act",
    eyebrow: "Federal Accommodation",
    description:
      "The federal reasonable-accommodation rule, and what HUD's May 2026 memo changed for emotional support animal requests.",
    image: "/images/fair house_act_2.webp",
  },
  {
    href: "/rights/hb-4164-explained/",
    label: "HB 4164 Explained",
    eyebrow: "Texas State Law",
    description:
      "A 2023 misdemeanor for representing an animal as a trained assistance or service animal when it is not. It does not set ESA letter rules.",
    image: "/images/residential_lease_keys.webp",
  },
];

/**
 * Hulio Care signature deep forest (#1F3D16) section featuring
 * an interactive 3-card horizontal expanding accordion on desktop and responsive cards on mobile.
 */
export default function TexasRights() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="rights" className="scroll-mt-24 relative overflow-hidden bg-brand-800 section-py">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-brand-950/60 blur-3xl"
      />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Know Your Rights"
            title="Your ESA Housing Rights in Texas"
            subhead="Housing accommodations for emotional support animals are requested under the federal Fair Housing Act and the Texas Fair Housing Act. Texas HB 4164 is a separate misdemeanor about misrepresenting a trained assistance or service animal."
            align="center"
            tone="light"
          />
        </Reveal>

        {/* Hulio Care horizontal expanding 3-card accordion on desktop */}
        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-4 lg:mt-12 lg:h-[440px] lg:flex-row lg:gap-4">
            {RIGHTS_CARDS.map((card, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={card.label}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`group relative overflow-hidden rounded-[20px] border border-white/15 bg-brand-950 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "lg:flex-[2.2]" : "lg:flex-[0.9]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    className="absolute inset-0 z-10 hidden cursor-pointer lg:block"
                    aria-label={`Expand ${card.label}`}
                  />

                  <div className="relative h-64 w-full lg:h-full">
                    <Image
                      src={card.image}
                      alt={card.label}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className={`object-cover transition-transform duration-700 ease-out ${
                        isActive ? "scale-100" : "scale-105 group-hover:scale-100"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isActive
                          ? "bg-gradient-to-t from-brand-950/90 via-brand-950/40 to-brand-950/10"
                          : "bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-brand-950/30"
                      }`}
                    />
                  </div>

                  {/* Card content overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-7">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 font-ui text-[11px] font-semibold text-brand-100 backdrop-blur-md">
                      {card.eyebrow}
                    </span>
                    <h3 className="mt-2.5 font-ui text-xl font-bold text-white sm:text-2xl">
                      {card.label}
                    </h3>

                    <div
                      className={`transition-all duration-300 ${
                        isActive
                          ? "mt-2 max-h-48 opacity-100"
                          : "mt-2 max-h-48 opacity-100 lg:mt-0 lg:max-h-0 lg:overflow-hidden lg:opacity-0"
                      }`}
                    >
                      <p className="max-w-md text-sm leading-relaxed text-brand-100">
                        {card.description}
                      </p>
                      <Link
                        href={card.href}
                        className="relative z-30 mt-4 inline-flex items-center gap-2 rounded-[12px] bg-white px-4 py-2 font-ui text-xs font-semibold text-brand-950 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-50 sm:text-sm"
                      >
                        <span>Learn More</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
