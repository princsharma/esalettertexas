import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ESA_LETTER_OFFER, ESA_RENEWAL_OFFER } from "@/data/pricing";
import { CLIENT_RATING } from "@/data/reviews";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

const ESA_PRICING = {
  title: ESA_LETTER_OFFER.name,
  price: ESA_LETTER_OFFER.priceDisplay,
  billingNote: `${ESA_LETTER_OFFER.billingNote} fee · no subscriptions`,
  badge: "MOST POPULAR",
  description:
    "A confidential ESA assessment reviewed by a licensed Texas mental health professional.",
  inclusions: [
    "Licensed Texas therapist review",
    "Personalized clinical assessment",
    "Signed and verifiable ESA letter when clinically appropriate",
    "Digital delivery",
    "24–48 hour typical turnaround",
    "Landlord verification support",
  ],
  refundPolicy:
    "Money-back guarantee if you do not qualify, subject to the terms of the service.",
  ctaLabel: "Start Your Assessment",
  ctaHref: TEXAS_SURVEY_URL,
};

const RENEWAL_PRICING = {
  title: ESA_RENEWAL_OFFER.name,
  price: ESA_RENEWAL_OFFER.priceDisplay,
  billingNote: "annual renewal · one-time",
  description:
    "Updated annual clinical re-evaluation for a new lease term or property manager verification.",
  inclusions: [
    "Brief annual clinical re-evaluation",
    "Fresh issue date & active TX license details",
    "Aligned with Fair Housing & TX HB 4164",
    "Priority 24–48 hour digital delivery",
  ],
  ctaLabel: "Renew ESA Letter ($79)",
  ctaHref: TEXAS_SURVEY_URL,
};

const HIGHLIGHTS_MATRIX = [
  { label: "Licensed Texas mental health therapist review", us: true, others: false },
  { label: "Complies with Fair Housing Act & Texas HB 4164", us: true, others: false },
  { label: "Includes therapist license credentials & letterhead", us: true, others: false },
  { label: "100% money-back guarantee if you don't qualify", us: true, others: false },
  { label: "HIPAA-encrypted intake & responsive verification", us: true, others: false },
  { label: "Transparent $99 evaluation & $79 annual renewal (no subscriptions)", us: true, others: false },
];

const PRICING_ICONS = {
  title: "/icons/hipaa-confidential.webp",
  renewal: "/icons/turnaround-24-48hr.webp",
  moneyBack: "/icons/Moneyback Guarantee.webp",
  rating: "/icons/rating-thumbs-up-orange.webp",
} as const;

function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.3 9.5a1 1 0 111.4-1.4l3.9 3.9 6.7-6.7a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="h-4 w-4 flex-none text-brand-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10 1a4 4 0 00-4 4v2H5a2 2 0 00-2 2v7a2 2 0 002 2h10a2 2 0 002-2V9a2 2 0 00-2-2h-1V5a4 4 0 00-4-4zm2 6V5a2 2 0 10-4 0v2h4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * PawCare highlighted pricing shelf cards ($99 Initial + $79 Annual Renewal)
 * paired with mobile-safe crisp lifestyle showcase & Highlights Comparison Matrix.
 */
export function PricingShot() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 relative overflow-hidden bg-brand-50 section-py"
    >
      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading
              eyebrow="Pricing"
              title={
                <>
                  Accessible &amp; Transparent{" "}
                  <span className="text-brand-600">Pricing</span>
                </>
              }
              subhead="Flat $99 evaluation for new letters and $79 for annual renewals — no hidden fees or recurring subscriptions."
              align="center"
            />
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-7xl items-stretch gap-7 sm:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {/* Card 1: $99 Standard ESA Assessment */}
          <Reveal delay={60} className="relative flex flex-col">
            <div className="conversion-card relative flex h-full flex-col justify-between overflow-hidden p-6 shadow-card sm:p-7">
              <div>
                <div className="absolute right-0 top-0 rounded-bl-xl bg-brand-600 px-3.5 py-1.5 font-ui text-[11px] font-bold tracking-wider text-white">
                  {ESA_PRICING.badge}
                </div>

                <div className="mt-2 flex items-center gap-3.5">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand-50 ring-1 ring-brand-200">
                    <Image
                      src={PRICING_ICONS.title}
                      alt="HIPAA-compliant confidential assessment icon"
                      width={44}
                      height={44}
                      className="h-7 w-7 object-contain"
                    />
                  </span>
                  <div>
                    <h3 className="conversion-pricing-title">{ESA_PRICING.title}</h3>
                    <p className="content-card-meta mt-0.5">First-time Texas evaluation</p>
                  </div>
                </div>

                <p className="content-card-body mt-4">{ESA_PRICING.description}</p>

                <div className="mt-5 flex flex-wrap items-end gap-x-2.5 gap-y-1 border-b border-brand-100 pb-5">
                  <span className="conversion-price">{ESA_PRICING.price}</span>
                  <span className="content-card-meta mb-1.5">{ESA_PRICING.billingNote}</span>
                </div>

                <div className="mt-5">
                  <p className="font-ui text-xs font-bold uppercase tracking-wider text-neutral-400">
                    What&apos;s included
                  </p>
                  <ul className="conversion-checklist mt-3.5 space-y-2.5">
                    {ESA_PRICING.inclusions.map((item) => (
                      <li key={item}>
                        <span
                          className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-600 text-white"
                          aria-hidden="true"
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  href={ESA_PRICING.ctaHref}
                  size="lg"
                  className="btn-mobile-full w-full justify-between"
                  iconBadge={
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  }
                >
                  {ESA_PRICING.ctaLabel}
                </Button>

                <p className="conversion-disclaimer mt-3 text-center">
                  No guarantee of clinical approval.
                </p>

                <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50/75 px-3.5 py-2.5">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-neutral-600">
                    <LockIcon />
                    <span>{ESA_PRICING.refundPolicy}</span>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: $79 Annual ESA Renewal */}
          <Reveal delay={110} className="relative flex flex-col">
            <div className="relative flex h-full flex-col justify-between rounded-[20px] border border-brand-200 border-b-[3px] border-b-brand-600 bg-white p-6 shadow-card sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-ui text-[11px] font-bold uppercase tracking-wider text-brand-700">
                    Returning Clients
                  </span>
                  <span className="font-ui text-xs font-semibold text-neutral-400">
                    Annual Lease Update
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3.5">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand-50 ring-1 ring-brand-200">
                    <Image
                      src={PRICING_ICONS.renewal}
                      alt="24-48 hour renewal evaluation icon"
                      width={44}
                      height={44}
                      className="h-7 w-7 object-contain"
                    />
                  </span>
                  <div>
                    <h3 className="conversion-pricing-title">{RENEWAL_PRICING.title}</h3>
                    <p className="content-card-meta mt-0.5">12-month updated documentation</p>
                  </div>
                </div>

                <p className="content-card-body mt-4">{RENEWAL_PRICING.description}</p>

                <div className="mt-5 flex flex-wrap items-end gap-x-2.5 gap-y-1 border-b border-brand-100 pb-5">
                  <span className="conversion-price">{RENEWAL_PRICING.price}</span>
                  <span className="content-card-meta mb-1.5">{RENEWAL_PRICING.billingNote}</span>
                </div>

                <div className="mt-5">
                  <p className="font-ui text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Renewal includes
                  </p>
                  <ul className="conversion-checklist mt-3.5 space-y-2.5">
                    {RENEWAL_PRICING.inclusions.map((item) => (
                      <li key={item}>
                        <span
                          className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-600 text-white"
                          aria-hidden="true"
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  href={RENEWAL_PRICING.ctaHref}
                  size="lg"
                  variant="tertiary"
                  className="btn-mobile-full w-full justify-between"
                >
                  <span>{RENEWAL_PRICING.ctaLabel}</span>
                  <svg className="btn-spin-icon h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Button>

                <p className="mt-3 text-center text-xs text-neutral-500">
                  <Link href="/renewal/" className="font-semibold text-brand-600 hover:underline">
                    Learn how annual renewals work →
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Column 3: Lifestyle Photo + Reassurance */}
          <Reveal
            delay={160}
            className="relative mx-auto flex w-full max-w-md flex-col justify-center md:col-span-2 lg:col-span-1 lg:mx-0 lg:max-w-none"
          >
            <div className="relative">
              <div className="group relative aspect-[4/4.35] overflow-hidden rounded-[20px] border border-brand-200 shadow-photo sm:aspect-[4/4.6]">
                <Image
                  src="/images/cozy_living_room_pets.webp"
                  alt="Emotional support animals relaxing comfortably at home"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 95vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 pb-6 sm:p-6 sm:pb-20">
                  <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-3 py-1 font-ui text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    Professional ESA Support
                  </span>
                  <h3 className="mt-2.5 max-w-xs font-ui text-xl font-bold text-white sm:mt-3 sm:text-2xl">
                    Compassionate support, clinical integrity.
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-brand-100">
                    Your assessment is reviewed confidentially by a qualified Texas mental health
                    professional.
                  </p>
                </div>
              </div>

              {/* Money-back guarantee card */}
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-brand-200 bg-white p-3.5 shadow-card sm:absolute sm:-bottom-5 sm:-left-3 sm:mt-0 sm:p-4 sm:shadow-card-hover">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-brand-50 ring-1 ring-brand-200">
                  <Image
                    src={PRICING_ICONS.moneyBack}
                    alt="Money-back guarantee icon"
                    width={36}
                    height={36}
                    className="h-7 w-7 object-contain"
                  />
                </span>
                <div>
                  <p className="font-ui text-sm font-bold text-neutral-900">Money-back guarantee</p>
                  <p className="text-xs text-neutral-500">If you do not qualify</p>
                </div>
              </div>

              {/* Rating badge */}
              <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full border border-brand-200 bg-white/95 px-3 py-1.5 font-ui text-xs font-bold text-neutral-900 shadow-card backdrop-blur-sm sm:-right-3 sm:-top-3 sm:bg-white sm:px-4 sm:py-2 sm:text-sm sm:shadow-card-hover">
                <Image
                  src={PRICING_ICONS.rating}
                  alt="Verified client rating icon"
                  width={24}
                  height={24}
                  unoptimized
                  className="h-4.5 w-4.5 object-contain sm:h-5 sm:w-5"
                />
                <span>
                  {CLIENT_RATING.ratingValue}/{CLIENT_RATING.bestRating}
                </span>
                <span className="font-medium text-neutral-400">rated</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* PawCare Highlights Comparison Matrix */}
        <Reveal delay={180} className="mx-auto mt-16 max-w-5xl">
          <div className="overflow-hidden rounded-[20px] border border-brand-600/35 border-b-[4px] border-b-brand-600 bg-white shadow-card">
            <div className="border-b border-brand-100 px-6 py-5 text-center sm:px-8">
              <h3 className="font-ui text-xl font-bold text-neutral-900 sm:text-2xl">
                How Real Clinical Evaluation Compares
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-brand-100 bg-neutral-50 text-left font-ui">
                    <th className="px-6 py-4 font-semibold text-neutral-600">Highlights</th>
                    <th className="px-6 py-4 text-center font-semibold text-neutral-500">
                      Instant Registry Sites
                    </th>
                    <th className="bg-brand-50/70 px-6 py-4 text-center font-bold text-brand-600">
                      ESA Letter Texas
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100">
                  {HIGHLIGHTS_MATRIX.map((row) => (
                    <tr key={row.label} className="transition-colors hover:bg-neutral-50/80">
                      <th scope="row" className="px-6 py-4 text-left font-medium text-neutral-800">
                        {row.label}
                      </th>
                      <td className="px-6 py-4 text-center">
                        <span
                          aria-label="No"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-danger-500/10 text-xs font-bold text-danger-500"
                        >
                          ✕
                        </span>
                      </td>
                      <td className="bg-brand-50/45 px-6 py-4 text-center">
                        <span
                          aria-label="Yes"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-white"
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default PricingShot;
