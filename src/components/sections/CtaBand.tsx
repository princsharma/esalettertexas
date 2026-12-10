import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { HERO_IMAGES } from "@/data/hero-images";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

const DEFAULT_BULLETS = [
  "Signed by a licensed Texas therapist",
  "Delivered as a verifiable PDF, ready to send",
  "Accepted by landlords, HOAs & property managers",
];

const DEFAULT_MINI_STEPS = ["Assessment", "Therapist review", "Your letter"];

function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
  );
}

function BandBackground() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-brand-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-0 h-56 w-56 rounded-full bg-brand-950/60 blur-3xl"
      />
    </>
  );
}

/**
 * Combined Hulio Care Deep Forest (#1F3D16) CTA Band + PawCare interactive flip-letter / mini-steps.
 */
export function CtaBand({
  title,
  subhead,
  ctaLabel = "Apply Now",
  ctaHref = TEXAS_SURVEY_URL,
  showLetter = false,
  bullets = DEFAULT_BULLETS,
  showSteps = false,
  steps = DEFAULT_MINI_STEPS,
  id,
}: {
  title: string;
  subhead?: string;
  ctaLabel?: string;
  ctaHref?: string;
  showLetter?: boolean;
  bullets?: string[];
  showSteps?: boolean;
  steps?: string[];
  id?: string;
}) {
  if (showLetter) {
    return (
      <section id={id} className="relative mb-0 overflow-hidden bg-brand-800 section-py">
        <BandBackground />

        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
            <Reveal className="text-center lg:text-left">
              <h2 className="text-h2 text-white [text-wrap:balance]">{title}</h2>
              {subhead && (
                <p className="mx-auto mt-2.5 max-w-xl text-brand-100 lg:mx-0">{subhead}</p>
              )}

              <ul className="mx-auto mt-5 max-w-md space-y-2.5 text-left lg:mx-0">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-brand-50">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-400/25 text-brand-100">
                      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M16.7 5.3a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.3 9.5a1 1 0 111.4-1.4l3.9 3.9 6.7-6.7a1 1 0 011.4 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    {b}
                  </li>
                ))}
              </ul>

              <Button
                href={ctaHref}
                size="lg"
                variant="light"
                className="mt-7 inline-flex items-center gap-2"
              >
                {ctaLabel}
                <ArrowIcon />
              </Button>
            </Reveal>

            <Reveal delay={120} className="relative mx-auto w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-[24rem] lg:max-w-none xl:w-[27rem]">
              <div className="conversion-letter-shell letter-preview-adaptive group relative rotate-2 shadow-letter transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-letter-hover">
                <div className="conversion-letter-preview">
                  <div className="flex items-center justify-between">
                    <span className="conversion-letter-kicker sm:text-sm">Official ESA Letter</span>
                    <svg className="h-5 w-5 text-brand-600 sm:h-6 sm:w-6" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M4 4a2 2 0 012-2h5.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm7 1V4l3 3h-2a1 1 0 01-1-1V5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                    Reviewed and signed by S. Alvarez, LPC, licensed to practice in Texas.
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:mt-7">
                    This letter confirms that the above-named client is currently under my care and
                    that their emotional support animal is a necessary part of their treatment plan,
                    as recognized under the Fair Housing Act.
                  </p>

                  <div className="mt-6 flex items-center gap-3 border-t border-brand-200 pt-5 sm:mt-8 sm:pt-6">
                    <div className="flip-card h-16 w-16 flex-none sm:h-20 sm:w-20" tabIndex={0}>
                      <div className="flip-card-inner h-full w-full">
                        <div className="flip-card-face flip-card-front h-full w-full overflow-hidden rounded-full ring-2 ring-brand-200">
                          <Image
                            src={HERO_IMAGES.therapist}
                            alt="Licensed reviewing therapist"
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flip-card-face flip-card-back flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-full bg-brand-600 text-white ring-2 ring-brand-400">
                          <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              d="M16.7 5.3a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.3 9.5a1 1 0 111.4-1.4l3.9 3.9 6.7-6.7a1 1 0 011.4 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-[10px] font-bold uppercase tracking-wide">Verified</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="font-display text-xl italic leading-none text-brand-700 sm:text-2xl">
                        S. Alvarez
                      </p>
                      <p className="mt-1.5 text-xs text-neutral-500">Licensed Therapist, LPC</p>
                    </div>
                  </div>

                  <p className="mt-6 text-center">
                    <span className="conversion-sample-badge">Illustrative sample</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    );
  }

  if (showSteps) {
    return (
      <section id={id} className="relative mb-0 overflow-hidden bg-brand-800 section-py">
        <BandBackground />

        <Container className="relative">
          <Reveal className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-h2 text-white [text-wrap:balance]">{title}</h2>
            {subhead && <p className="mx-auto mt-2.5 max-w-xl text-brand-100">{subhead}</p>}

            <ul className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-3">
              {steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="group inline-flex cursor-default items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-2 pl-2 pr-4 font-ui text-sm font-medium text-brand-50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white text-xs font-bold text-brand-950 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-white">
                      {i + 1}
                    </span>
                    {step}
                  </span>
                  {i < steps.length - 1 && (
                    <svg className="hidden h-4 w-4 flex-none text-brand-300 sm:block" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </li>
              ))}
            </ul>

            <Button
              href={ctaHref}
              size="lg"
              variant="light"
              className="mt-8 inline-flex items-center gap-2"
            >
              {ctaLabel}
              <ArrowIcon />
            </Button>
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section
      id={id}
      className="relative isolate mb-0 overflow-hidden rounded-[20px] bg-brand-800 shadow-card-brand"
    >
      <BandBackground />

      <Container className="relative py-8 text-center sm:py-10 lg:py-12 lg:text-left">
        <div className="mx-auto min-w-0 max-w-2xl lg:mx-0">
          <h2 className="cta-band-inline-title text-white [text-wrap:balance]">{title}</h2>
          {subhead && <p className="cta-band-inline-subhead mt-2 text-brand-100">{subhead}</p>}

          <Button
            href={ctaHref}
            size="md"
            variant="light"
            className="btn-mobile-full relative mt-6 inline-flex w-full max-w-md items-center justify-center lg:w-auto"
          >
            {ctaLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
