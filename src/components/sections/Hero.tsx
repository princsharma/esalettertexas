import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroCurvedMarquee, HeroScrollStage } from "./HeroMotion";

type TrustBadge = { label: string; icon?: string; lines?: [string, string] };

const HERO_AVATARS = [
  { src: "/doctors/robert-staaf.webp", alt: "Robert Staaf, LCSW" },
  { src: "/doctors/leslie-k.-gamble.webp", alt: "Leslie K. Gamble, LCSW" },
  { src: "/doctors/-dr-gaurav-patel.webp", alt: "Gaurav Patel" },
  { src: "/images/woman_document_rounded.webp", alt: "Texas ESA client" },
];

/** Optional backdrop photo helper kept for backwards export compatibility. */
export function HeroPhotoBackdrop({ src }: { src: string }) {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={src}
          alt="Decorative background photo behind the page hero"
          fill
          preload
          quality={75}
          sizes="100vw"
          className="media-photo"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-hero-mesh opacity-90 mix-blend-multiply" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/35 to-brand-950/20" />
    </>
  );
}

/**
 * Combined PawCare + Hulio Care Hero:
 * - `variant="full"`: Hulio scroll-shrinking stage wrapping PawCare's editorial cream hero,
 *   avatar stack, CTAs with sweep/pill animations, and continuous Right-to-Left curved photo marquee.
 * - `variant="compact"`: PawCare warm cream split editorial hero with crisp framed HD photography
 *   and signature hover CTAs across internal pages.
 */
export function Hero({
  eyebrow,
  title,
  subhead,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  trustBadges = [],
  variant = "full",
  image = null,
  backgroundImage = null,
}: {
  eyebrow?: string;
  title: string;
  subhead: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  trustBadges?: TrustBadge[];
  variant?: "full" | "compact";
  image?: string | null;
  backgroundImage?: string | null;
}) {
  const isFull = variant === "full";

  if (!isFull) {
    const heroPhoto = backgroundImage ?? image;

    return (
      <section className="relative overflow-hidden border-b border-brand-200/70 bg-background py-10 sm:py-14 md:py-16">
        {/* Soft Hulio mint & peach ambient washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[12%] h-80 w-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,243,235,0.95) 0%, rgba(255,243,235,0) 70%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-[8%] h-72 w-72 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,242,234,0.7) 0%, rgba(255,242,234,0) 70%)" }}
        />

        <Container className="relative">
          <div
            className={
              heroPhoto
                ? "grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12"
                : "mx-auto max-w-3xl text-center"
            }
          >
            <div className="min-w-0">
              {eyebrow && (
                <p className="animate-hero-1 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 font-ui text-xs font-semibold text-brand-700 shadow-xs sm:text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </p>
              )}

              <h1 className="animate-hero-2 mt-4 text-hero-compact text-neutral-900 [text-wrap:balance] [overflow-wrap:anywhere]">
                {title}
              </h1>

              {subhead && (
                <p
                  className={`animate-hero-3 mt-4 text-body-lg text-neutral-500 sm:mt-5 ${
                    heroPhoto ? "max-w-xl" : "mx-auto max-w-2xl"
                  }`}
                >
                  {subhead}
                </p>
              )}

              <div
                className={`animate-hero-4 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 ${
                  heroPhoto ? "" : "justify-center"
                }`}
              >
                <Button
                  href={ctaHref}
                  size="lg"
                  className="btn-mobile-full sm:w-auto"
                  iconBadge={
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4.5 10h11M11 5.5L15.5 10 11 14.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  }
                >
                  {ctaLabel}
                </Button>
                {secondaryCtaLabel && secondaryCtaHref && (
                  <Button
                    href={secondaryCtaHref}
                    size="lg"
                    variant="tertiary"
                    className="btn-mobile-full sm:w-auto"
                  >
                    <span>{secondaryCtaLabel}</span>
                    <svg
                      className="btn-spin-icon h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                    >
                      <path d="M4 6h12M4 10h12M4 14h8" strokeLinecap="round" />
                    </svg>
                  </Button>
                )}
              </div>

              {trustBadges.length > 0 && (
                <ul
                  className={`animate-hero-4 mt-6 flex flex-wrap gap-2 ${
                    heroPhoto ? "" : "justify-center"
                  }`}
                >
                  {trustBadges.map((b) => (
                    <li
                      key={b.label}
                      className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-800 shadow-xs"
                    >
                      <span>{b.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {heroPhoto && (
              <div className="animate-hero-3 relative mx-auto w-full max-w-lg lg:max-w-none">
                {/* Decorative PawCare sage doodle flourish */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 96 68"
                  fill="none"
                  className="animate-float-slow pointer-events-none -top-6 -right-4 hidden h-14 w-20 text-brand-300 lg:absolute lg:block"
                >
                  <path
                    d="M90 16C78 16 72 30 78 40C83 49 71 58 62 49C55 42 64 29 69 35C74 41 62 58 44 54C34 52 35 37 43 39C51 41 40 60 20 56C12 54 7 58 4 62"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="group relative overflow-hidden rounded-[24px] border border-brand-200 bg-white p-2 shadow-[0_22px_50px_rgba(20,19,25,0.12)]">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[18px] bg-brand-50 lg:aspect-[4/3.3]">
                    <Image
                      src={heroPhoto}
                      alt={title}
                      fill
                      preload
                      quality={75}
                      sizes="(max-width: 1024px) 92vw, 520px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                    />

                    {/* Crisp PawCare verification badge floating inside corner */}
                    <div className="absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-[14px] border border-brand-100/90 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur-sm">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-brand-600 text-white">
                        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.414L8.5 12.086l6.793-6.793a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-ui text-xs font-bold text-neutral-900">
                          Texas Licensed Clinician Review
                        </p>
                        <p className="truncate text-[11px] text-neutral-500">
                          Fair Housing Act &amp; HB 4164 Compliant
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <div className="overflow-x-clip bg-background">
      <HeroScrollStage>
        <section className="relative bg-background pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20">
          {/* Subtle Hulio mint ambient background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-[26rem] w-[42rem] -translate-x-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,243,235,0.95) 0%, rgba(255,243,235,0) 68%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 right-[6%] h-60 w-60 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,242,234,0.75) 0%, rgba(255,242,234,0) 70%)" }}
          />

          <Container className="relative">
            {/* Editorial content fades cleanly on scroll like Hulio Care */}
            <div
              className="mx-auto max-w-3xl text-center transition-opacity duration-75"
              style={{ opacity: "var(--hero-scroll-opacity, 1)" }}
            >
              {/* PawCare overlapping avatar stack + Hulio rating trust badge */}
              <div className="animate-hero-1 inline-flex flex-col items-center gap-2.5">
                <div className="flex items-center -space-x-2.5">
                  {HERO_AVATARS.map((avatar) => (
                    <span
                      key={avatar.src}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-brand-100 shadow-xs"
                    >
                      <Image
                        src={avatar.src}
                        alt={avatar.alt}
                        fill
                        quality={75}
                        sizes="40px"
                        className="object-cover object-top"
                      />
                    </span>
                  ))}
                  {image && (
                    <span className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-brand-100 shadow-xs">
                      <Image
                        src={image}
                        alt="Emotional support pet"
                        fill
                        quality={75}
                        sizes="40px"
                        className="object-cover"
                      />
                    </span>
                  )}
                </div>

                <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1 text-xs font-semibold text-neutral-700 shadow-xs">
                  <span className="flex items-center gap-0.5 text-accent-500" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 2a1 1 0 01.894.553l1.382 2.76 3.046.443a1 1 0 01.555 1.706l-2.205 2.15.52 3.034a1 1 0 01-1.451 1.054L10 12.27l-2.741 1.43a1 1 0 01-1.451-1.054l.52-3.034-2.205-2.15a1 1 0 01.555-1.706l3.046-.443 1.382-2.76A1 1 0 0110 2z" />
                      </svg>
                    ))}
                  </span>
                  <span>4.9/5 Exceptional Rating · Trusted by 4,000+ Texans</span>
                  {eyebrow && <span className="hidden text-brand-600 sm:inline">· {eyebrow}</span>}
                </div>
              </div>

              {/* Centered PawCare Fraunces headline flanked by sage curled SVG doodles */}
              <div className="animate-hero-2 relative mt-5 sm:mt-6">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 96 68"
                  fill="none"
                  className="animate-float-slow pointer-events-none absolute -top-5 -left-2 hidden h-14 w-20 text-brand-300 md:block lg:-left-10 lg:h-16 lg:w-24"
                >
                  <path
                    d="M6 52C18 52 24 38 18 28C13 19 25 10 34 19C41 26 32 39 27 33C22 27 34 10 52 14C62 16 61 31 53 29C45 27 56 8 76 12C84 14 89 10 92 6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>

                <h1 className="text-display text-neutral-900 [text-wrap:balance] [overflow-wrap:anywhere]">
                  {title}
                </h1>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 96 68"
                  fill="none"
                  className="animate-float-slow-delayed pointer-events-none absolute -bottom-4 -right-2 hidden h-14 w-20 text-brand-300 md:block lg:-right-10 lg:h-16 lg:w-24"
                >
                  <path
                    d="M90 16C78 16 72 30 78 40C83 49 71 58 62 49C55 42 64 29 69 35C74 41 62 58 44 54C34 52 35 37 43 39C51 41 40 60 20 56C12 54 7 58 4 62"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Subhead */}
              <p className="animate-hero-3 mx-auto mt-4 max-w-2xl text-body-lg text-neutral-400 sm:mt-5">
                {subhead}
              </p>

              {/* PawCare primary dark CTA (white sweep) + white/teal secondary button (sage pill + 360 icon spin) */}
              <div className="animate-hero-4 mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
                <Button
                  href={ctaHref}
                  size="lg"
                  className="btn-mobile-full sm:w-auto"
                  iconBadge={
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="4" width="14" height="13" rx="2.5" />
                      <path d="M3 8h14M7 2.5v3M13 2.5v3" strokeLinecap="round" />
                    </svg>
                  }
                >
                  {ctaLabel}
                </Button>
                {secondaryCtaLabel && secondaryCtaHref && (
                  <Button
                    href={secondaryCtaHref}
                    size="lg"
                    variant="tertiary"
                    className="btn-mobile-full sm:w-auto"
                  >
                    <span>{secondaryCtaLabel}</span>
                    <svg
                      className="btn-spin-icon h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M4 6h12M4 10h12M4 14h8" strokeLinecap="round" />
                    </svg>
                  </Button>
                )}
              </div>

              {/* Compact PawCare trust indicators */}
              {trustBadges.length > 0 && (
                <ul className="animate-hero-4 mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  {trustBadges.map((b) => (
                    <li
                      key={b.label}
                      className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-800 shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                    >
                      {b.icon && (
                        <Image
                          src={b.icon}
                          alt=""
                          width={18}
                          height={18}
                          className="h-4.5 w-4.5 object-contain"
                        />
                      )}
                      <span>{b.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Container>

          {/* Full-bleed PawCare 3D Concave Panorama Gallery */}
          <div className="animate-hero-4">
            <HeroCurvedMarquee />
          </div>
        </section>
      </HeroScrollStage>
    </div>
  );
}
