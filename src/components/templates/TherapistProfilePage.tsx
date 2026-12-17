import Image from "next/image";
import { Breadcrumbs, CtaBand } from "@/components/sections";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { TeamMember } from "@/data/team";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-brand-200 border-b-[3px] border-b-brand-600 bg-white px-4 py-5 text-center shadow-card sm:px-6">
      <p className="text-stat text-brand-600">{value}</p>
      <p className="mt-1 font-ui text-xs font-semibold uppercase tracking-wide text-neutral-500 sm:text-sm">
        {label}
      </p>
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 font-ui text-xs font-semibold text-brand-700 shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>
        <h2 className="mt-3 text-h2 text-neutral-900">{title}</h2>
      </div>
      <p className="max-w-xl text-sm leading-relaxed text-neutral-500 lg:max-w-md lg:text-right">
        {description}
      </p>
    </div>
  );
}

function LicenseRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-brand-100 py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <span className="font-ui text-xs font-bold uppercase tracking-wide text-brand-600">{label}</span>
      <span className="text-sm font-semibold text-neutral-900 sm:text-right">{value}</span>
    </div>
  );
}

export function TherapistProfilePage({ member }: { member: TeamMember }) {
  const focusCount = String(member.profileFocusAreas.length);
  const firstName = member.name.split(/[,\s]/)[0];
  const needsCredentialSuffix = !member.name.includes(member.credential);

  return (
    <>
      <Breadcrumbs
        pageUrl={`/about-our-therapists/${member.slug}/`}
        items={[
          { label: "Home", href: "/" },
          { label: "About Our Therapists", href: "/about-our-therapists/" },
          { label: member.name },
        ]}
      />

      {/* PawCare Cream Editorial + Spotlight Portrait Hero */}
      <section className="relative overflow-hidden border-b border-brand-200/70 bg-background py-10 sm:py-14 md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[12%] h-80 w-96 rounded-full bg-brand-50/90 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[8%] h-72 w-72 rounded-full bg-accent-50/70 blur-3xl"
        />

        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="order-2 min-w-0 lg:order-1">
            <p className="animate-hero-1 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 font-ui text-xs font-semibold text-brand-700 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
              <span>Licensed Clinician · {member.credential}</span>
            </p>

            <h1 className="animate-hero-2 mt-4 text-hero-compact text-neutral-900 [text-wrap:balance]">
              {member.name}
              {needsCredentialSuffix && (
                <span className="text-brand-600">, {member.credential}</span>
              )}
            </h1>

            <p className="animate-hero-2 mt-2 font-ui text-base font-semibold text-brand-700">
              {member.roleTitle}
            </p>

            <p className="animate-hero-3 mt-4 max-w-xl text-body-lg text-neutral-500">
              {member.bio}
            </p>

            <div className="animate-hero-3 mt-6 grid grid-cols-3 gap-3 sm:max-w-md">
              {[
                { v: member.licensedIn, l: "Jurisdiction" },
                { v: focusCount, l: "Focus Areas" },
                { v: member.credential, l: "License" },
              ].map((chip) => (
                <div
                  key={chip.l}
                  className="rounded-2xl border border-brand-200 bg-white px-3 py-3 text-center shadow-xs"
                >
                  <p className="font-heading text-lg font-bold text-brand-600">{chip.v}</p>
                  <p className="font-ui text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                    {chip.l}
                  </p>
                </div>
              ))}
            </div>

            <div className="animate-hero-4 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={TEXAS_SURVEY_URL}
                size="lg"
                className="btn-mobile-full sm:w-auto"
                iconBadge={
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <rect x="3" y="4" width="14" height="13" rx="2.5" />
                    <path d="M3 8h14M7 2.5v3M13 2.5v3" strokeLinecap="round" />
                  </svg>
                }
              >
                Schedule consultation
              </Button>
              <Button
                href="/about-our-therapists/"
                size="lg"
                variant="tertiary"
                className="btn-mobile-full sm:w-auto"
              >
                <span>All therapists</span>
                <svg className="btn-spin-icon h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M4.5 10h11M11 5.5L15.5 10 11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
            </div>
          </div>

          {/* PawCare Spotlight Clinician Portrait Card */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="animate-hero-2 relative w-full max-w-[360px]">
              <div className="relative overflow-hidden rounded-[24px] border border-brand-600/35 bg-white p-2 shadow-[0_24px_54px_rgba(3,52,48,0.14)]">
                <div className="relative aspect-[4/4.65] overflow-hidden rounded-[18px] bg-brand-50">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.credential}`}
                    fill
                    priority
                    quality={95}
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
                  />

                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white/95 px-3 py-1 font-ui text-xs font-semibold text-brand-700 shadow-xs backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
                    Available
                  </span>

                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-brand-200 bg-white/95 px-3 py-1 font-ui text-xs font-semibold text-brand-700 shadow-xs backdrop-blur-sm">
                    <svg className="h-3.5 w-3.5 text-brand-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    TX license
                  </span>

                  {/* Signature PawCare floating white footer pill */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-[14px] border border-brand-100/90 bg-white/95 p-2.5 shadow-[0_10px_28px_rgba(3,52,48,0.14)] backdrop-blur-sm">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-600 text-white">
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                        <path d="M5 10.5l3.2 3.2L15 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-sm font-bold text-neutral-900">
                        {member.name}
                      </p>
                      <p className="truncate font-ui text-xs text-neutral-500">
                        Texas license printed on the letter
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* PawCare Quick Metrics Row */}
      <section className="bg-background py-8 sm:py-10">
        <Container>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            <StatCard value={member.licensedIn} label="Letter jurisdiction" />
            <StatCard value={focusCount} label="Specialization areas" />
            <StatCard value={member.credential} label="Clinical credentials" />
            <StatCard value="24–48 Hr" label="Typical turnaround" />
          </div>
        </Container>
      </section>

      {/* Bio Narrative & Deep Hulio Forest Philosophy */}
      <section className="bg-white section-py">
        <Container>
          <SectionIntro
            eyebrow={`Get to know ${firstName}`}
            title="About me & my clinical approach"
            description={`${member.tagline}. Evaluations follow Texas housing documentation standards—clear, verifiable, and clinically grounded.`}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-5 lg:gap-8">
            <div className="rounded-2xl border border-brand-200 bg-background/60 p-6 shadow-card sm:p-8 lg:col-span-3">
              <div className="space-y-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                {member.longBio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-brand-800 p-6 text-white shadow-card sm:p-8 lg:col-span-2">
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-brand-400/20 blur-2xl"
                aria-hidden="true"
              />
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-ui text-xs font-semibold text-brand-100">
                Clinical Philosophy
              </span>
              <blockquote className="mt-6 border-l-4 border-brand-300 py-1 pl-4 font-heading text-lg italic leading-relaxed text-white">
                &ldquo;{member.philosophy}&rdquo;
              </blockquote>
              <p className="mt-6 font-ui text-xs font-semibold uppercase tracking-wide text-brand-200">
                — {member.name}
                {needsCredentialSuffix ? `, ${member.credential}` : ""}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Focus Areas */}
      <section className="border-t border-brand-200/70 bg-background section-py">
        <Container>
          <SectionIntro
            eyebrow="Areas of focus"
            title="Where I can help you"
            description="Clinical themes commonly addressed during ESA and mental health evaluations—each case is reviewed individually."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {member.profileFocusAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-3 rounded-2xl border border-brand-200 border-b-[3px] border-b-brand-600 bg-white px-5 py-4 text-base font-semibold text-neutral-900 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.414L8.5 12.086l6.793-6.793a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* License & States Served */}
      <section className="border-t border-brand-200/70 bg-white section-py">
        <Container>
          <SectionIntro
            eyebrow="Credentials"
            title="License & states served"
            description="This Texas site lists Texas as the jurisdiction for housing letters. The license number is printed on the signed letter. Look that number up with the Texas Behavioral Health Executive Council, or the Texas Medical Board for a physician."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-200 border-b-[3px] border-b-brand-600 bg-background/50 p-6 shadow-card sm:p-8">
              <h3 className="border-b-2 border-brand-600 pb-2.5 font-heading text-base font-bold text-neutral-900">
                License information
              </h3>
              <div className="mt-2">
                <LicenseRow label="Type" value={member.license.type} />
                <LicenseRow label="Full title" value={member.license.fullTitle} />
                <LicenseRow label="Practice level" value={member.license.practiceLevel} />
                <LicenseRow label="Experience" value={member.license.experience} />
                <LicenseRow label="Jurisdiction on this site" value="Texas" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                The license number is printed on the letter, not replaced by a registry ID. Mental health licenses:{" "}
                <a
                  className="font-semibold text-brand-700 underline underline-offset-2"
                  href="https://www.bhec.texas.gov/verify-a-license/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Texas Behavioral Health Executive Council
                </a>
                . Physicians:{" "}
                <a
                  className="font-semibold text-brand-700 underline underline-offset-2"
                  href="https://profile.tmb.state.tx.us/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Texas Medical Board
                </a>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-brand-200 border-b-[3px] border-b-brand-600 bg-background/50 p-6 shadow-card sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-base font-bold text-neutral-900">States served</h3>
                <span className="inline-flex shrink-0 items-center rounded-full border border-brand-200 bg-white px-3 py-1 font-ui text-xs font-semibold text-brand-700">
                  {member.licensedIn}
                </span>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {member.statesServed.map((state) => (
                  <li
                    key={state}
                    className="flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-3 py-2 text-sm font-medium text-neutral-800 shadow-2xs"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                    <span>{state}</span>
                  </li>
                ))}
              </ul>
              {member.licensedIn.includes("+") && (
                <p className="mt-4 text-xs text-neutral-500">
                  Additional states may apply; your letter lists the evaluator&apos;s active license at signing.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready to work with a licensed clinician?"
        subhead="Confidential online assessment. HIPAA aligned. No registry shortcuts."
        ctaLabel="Apply Now"
        ctaHref={TEXAS_SURVEY_URL}
      />
    </>
  );
}
