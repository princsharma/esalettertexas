"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM, type TeamMember } from "@/data/team";

function SpotlightDoctorCard({
  member,
  position,
  onSelect,
}: {
  member: TeamMember;
  position: "prev" | "center" | "next";
  onSelect?: () => void;
}) {
  const isCenter = position === "center";
  const tiltClass =
    position === "prev"
      ? "-rotate-3 scale-[0.9] opacity-75 hover:opacity-90"
      : position === "next"
        ? "rotate-3 scale-[0.9] opacity-75 hover:opacity-90"
        : "rotate-0 scale-100 z-20";

  return (
    <div
      onClick={!isCenter ? onSelect : undefined}
      role={!isCenter ? "button" : undefined}
      tabIndex={!isCenter ? 0 : undefined}
      onKeyDown={
        !isCenter && onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      aria-label={!isCenter ? `Focus profile for ${member.name}` : undefined}
      className={`group relative overflow-hidden rounded-[20px] bg-white transition-all duration-500 ease-out ${tiltClass} ${
        isCenter
          ? "w-full max-w-[350px] border border-brand-600/35 shadow-[0_24px_54px_rgba(20,19,25,0.14)]"
          : "hidden md:block w-[275px] lg:w-[305px] shrink-0 cursor-pointer border border-brand-200/70 shadow-card"
      }`}
    >
      <div className={`relative w-full overflow-hidden bg-brand-50 ${isCenter ? "aspect-[4/4.65]" : "aspect-[4/4.5]"}`}>
        <Image
          src={member.image}
          alt={`${member.name}, ${member.credential}`}
          fill
          quality={95}
          sizes="(max-width: 767px) 90vw, 360px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Cream spotlight wash over flanking cards so the active doctor stays in crisp focus */}
        {!isCenter && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#FAF8F4]/60 backdrop-blur-[0.5px] transition-opacity duration-300 group-hover:bg-[#FAF8F4]/40"
          />
        )}

        {/* Bottom gradient behind floating white clinician pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
        />

        {/* Floating PawCare white clinician footer pill */}
        <div
          className={`absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-[14px] border border-brand-100/80 bg-white/95 p-2.5 shadow-[0_10px_28px_rgba(20,19,25,0.14)] backdrop-blur-sm transition-all duration-300 ${
            !isCenter ? "opacity-65" : "opacity-100"
          }`}
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-brand-100 bg-brand-50">
            <Image
              src={member.image}
              alt=""
              fill
              quality={90}
              sizes="48px"
              className="object-cover object-top"
            />
          </div>

          <div className="min-w-0 flex-1 text-left">
            <p className="truncate font-heading text-sm font-bold text-neutral-900 sm:text-base">
              {member.name}
            </p>
            <p className="truncate font-ui text-xs font-medium text-neutral-400">
              {member.credential} · {member.roleTitle}
            </p>
          </div>

          <Link
            href={`/about-our-therapists/${member.slug}/`}
            aria-label={`View full profile for ${member.name}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-600 text-white shadow-xs transition-all duration-200 hover:bg-brand-700 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <svg
              className="h-4.5 w-4.5"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4.5 10h11M11 5.5L15.5 10 11 14.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * PawCare "Meet Our Doctors" tilted 3-card spotlight carousel.
 * Renders the center active clinician upright and vibrant alongside tilted,
 * cream-washed neighbor cards and square teal prev/next buttons underneath.
 */
export function TeamGrid({ members = TEAM }: { members?: TeamMember[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (members.length === 0) return null;

  const count = members.length;
  const activeMember = members[activeIndex % count];
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  const goPrev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const goNext = () => setActiveIndex((i) => (i + 1) % count);

  return (
    <section className="relative overflow-hidden bg-background section-py">
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Meet Our Therapists"
            title={
              <>
                Licensed Texas{" "}
                <span className="text-brand-600">Mental Health Professionals</span>
              </>
            }
            subhead="Our clinicians specialize in compassionate, evidence-based emotional support evaluations and Texas housing compliance."
            align="center"
          />
        </Reveal>

        {/* 3-card PawCare spotlight carousel stage */}
        <div className="mt-10 flex items-center justify-center gap-6 sm:mt-12 lg:gap-10">
          {count > 1 && (
            <SpotlightDoctorCard
              member={members[prevIndex]}
              position="prev"
              onSelect={goPrev}
            />
          )}

          <SpotlightDoctorCard member={activeMember} position="center" />

          {count > 1 && (
            <SpotlightDoctorCard
              member={members[nextIndex]}
              position="next"
              onSelect={goNext}
            />
          )}
        </div>

        {/* PawCare square #0E5C56 prev/next controls */}
        {count > 1 && (
          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous clinician"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-brand-600 text-white shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:bg-brand-700 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                <path d="M15.5 10h-11M9 5.5L4.5 10 9 14.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next clinician"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-brand-600 text-white shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:bg-brand-700 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                <path d="M4.5 10h11M11 5.5L15.5 10 11 14.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}

        {/* Active clinician clinical credentials & bio summary strip */}
        <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-brand-200/80 bg-white px-5 py-4 text-center shadow-xs">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-brand-700">
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 border border-brand-200">
              {activeMember.licensedIn}
            </span>
            {activeMember.focusAreas?.slice(0, 3).map((area) => (
              <span
                key={area}
                className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-neutral-600"
              >
                {area}
              </span>
            ))}
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
            {activeMember.bio}
          </p>
          <p className="mt-2.5">
            <Link
              href={`/about-our-therapists/${activeMember.slug}/`}
              className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold text-brand-600 hover:text-brand-800 hover:underline"
            >
              <span>View {activeMember.name}&apos;s full license profile</span>
              <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
