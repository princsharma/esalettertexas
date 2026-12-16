import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CLIENT_RATING, REVIEWS, type ReviewItem } from "@/data/reviews";

function FiveStars() {
  return (
    <span role="img" className="flex items-center gap-0.5 text-accent-500" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg key={idx} className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 2a1 1 0 01.894.553l1.382 2.76 3.046.443a1 1 0 01.555 1.706l-2.205 2.15.52 3.034a1 1 0 01-1.451 1.054L10 12.27l-2.741 1.43a1 1 0 01-1.451-1.054l.52-3.034-2.205-2.15a1 1 0 01.555-1.706l3.046-.443 1.382-2.76A1 1 0 0110 2z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ review, duplicate = false }: { review: ReviewItem; duplicate?: boolean }) {
  return (
    <article className="flex w-[310px] shrink-0 flex-col justify-between rounded-[20px] border border-brand-200 border-b-[3px] border-b-brand-600 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-600 hover:shadow-card-hover sm:w-[360px] sm:p-6">
      <div>
        {/* PawCare top row: Name/location left + square rounded avatar right */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <FiveStars />
            <p className="mt-2 truncate font-heading text-base font-bold text-neutral-900">
              {review.author}
            </p>
            <p className="truncate font-ui text-xs font-medium text-neutral-400">
              {review.location}
            </p>
          </div>

          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[12px] border border-brand-200 bg-brand-50">
            <Image
              src={review.avatar}
              alt={duplicate ? "" : review.avatarAlt}
              fill
              quality={90}
              sizes="48px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Crisp PawCare horizontal divider */}
        <div className="my-4 h-px bg-brand-100" aria-hidden="true" />

        <p className="text-sm leading-relaxed text-neutral-600">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 pt-2">
        <span className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold text-brand-600">
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clipRule="evenodd"
            />
          </svg>
          <span>Verified Evaluation</span>
        </span>

        <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 font-ui text-[11px] font-semibold text-brand-700">
          {review.badge}
        </span>
      </div>
    </article>
  );
}

/**
 * PawCare Testimonials / Reviews horizontal marquee section on warm logo-peach (#FFF3EB),
 * replacing duplicate clinical slides cleanly with verified Texas client feedback cards.
 */
export function ReviewsMarquee() {
  return (
    <section id="reviews" className="scroll-mt-24 relative overflow-hidden bg-brand-50 section-py">
      <Container>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <SectionHeading
              eyebrow="Client Reviews"
              title={
                <>
                  Trusted by <span className="text-brand-600">Texas Renters</span>
                </>
              }
              subhead="Read what Texas tenants and homeowners say about their private online evaluation and housing-ready documentation."
              align="center"
            />

            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-brand-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 shadow-xs sm:text-sm">
              <FiveStars />
              <span>{CLIENT_RATING.ratingValue} / {CLIENT_RATING.bestRating} Average Rating</span>
              <span className="text-neutral-300" aria-hidden="true">|</span>
              <span className="text-brand-600">
                {CLIENT_RATING.ratingCount.toLocaleString("en-US")}+ ESA Evaluations Conducted
              </span>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Full-width PawCare continuous marquee strip with logo-peach edge fades */}
      <Reveal delay={90}>
        <div
          className="marquee-wrapper relative mx-auto mt-10 w-full max-w-[1480px] overflow-hidden py-3 sm:mt-12"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#fff3eb] via-[#fff3eb]/80 to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#fff3eb] via-[#fff3eb]/80 to-transparent sm:w-20"
          />

          <div className="animate-marquee-slow flex w-max gap-5 px-3">
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                aria-hidden={copyIndex === 1}
                className="flex shrink-0 gap-5"
              >
                {REVIEWS.map((review) => (
                  <ReviewCard
                    key={`${copyIndex}-${review.author}`}
                    review={review}
                    duplicate={copyIndex === 1}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
