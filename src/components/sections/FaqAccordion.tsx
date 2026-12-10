"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

export type FaqItem = { question: string; answer: string };

export function FaqCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="conversion-faq-item" data-open={isOpen ? "true" : "false"}>
      <button
        type="button"
        className="conversion-faq-trigger"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="conversion-faq-question">{item.question}</span>
        {/* Hulio Care signature + that rotates 45deg smoothly into × */}
        <span
          className={`conversion-faq-toggle ${isOpen ? "rotate-45" : "rotate-0"}`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="conversion-faq-answer-wrap">
            <p className="conversion-faq-answer">{item.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Combined Hulio Care + PawCare FAQ Accordion:
 * - Default split view (`railGutter = false` & `splitLayout = true`): Hulio sticky left column + optional PawCare portrait + #C8E6BF accordion rows.
 * - Subpage compact 2-col view when `railGutter` is true.
 */
export function FaqAccordion({
  items,
  title = "Frequently Asked Questions",
  subhead = "Find clear answers about Texas ESA evaluations, landlord verification, and Fair Housing Act protections.",
  railGutter = false,
  showPhoto = false,
}: {
  items: FaqItem[];
  title?: ReactNode;
  subhead?: string;
  railGutter?: boolean;
  showPhoto?: boolean;
}) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(() => new Set([0]));

  function toggle(i: number) {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const useSplitLayout = !railGutter && showPhoto;

  return (
    <div id="faq" className="scroll-mt-24">
      <section className="relative bg-white section-py">
        <Container className={`relative ${railGutter ? "" : useSplitLayout ? "" : "max-w-5xl"}`}>
          {useSplitLayout ? (
            <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
              {/* Hulio sticky left header + PawCare action buttons + clinic portrait */}
              <Reveal className="lg:sticky lg:top-28">
                <SectionHeading eyebrow="FAQ" title={title} subhead={subhead} />

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={TEXAS_SURVEY_URL} size="md">
                    Start Assessment
                  </Button>
                  <Button href="/faq/" size="md" variant="tertiary">
                    All FAQs
                  </Button>
                </div>

                <div className="mt-8 hidden overflow-hidden rounded-[20px] border border-brand-200 shadow-card lg:block">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/fair house_act_2.webp"
                      alt="Texas couple welcoming their emotional support dog at home"
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={80} className="flex flex-col gap-3.5">
                {items.map((item, i) => (
                  <FaqCard
                    key={item.question}
                    item={item}
                    isOpen={openIndexes.has(i)}
                    onToggle={() => toggle(i)}
                  />
                ))}
              </Reveal>
            </div>
          ) : (
            <div className={railGutter ? "lg:grid lg:grid-cols-[1fr_18rem] lg:gap-12" : ""}>
              <div className={railGutter ? "mx-auto min-w-0 max-w-5xl lg:mx-0 lg:max-w-none" : ""}>
                <SectionHeading eyebrow="FAQ" title={title} subhead={subhead} align="center" />

                <div className="card-grid-2 mt-10">
                  {[0, 1].map((column) => (
                    <div key={column} className="flex flex-col gap-4">
                      {items
                        .map((item, i) => ({ item, i }))
                        .filter((_, idx) => idx % 2 === column)
                        .map(({ item, i }) => (
                          <FaqCard
                            key={item.question}
                            item={item}
                            isOpen={openIndexes.has(i)}
                            onToggle={() => toggle(i)}
                          />
                        ))}
                    </div>
                  ))}
                </div>
              </div>

              {railGutter && <div aria-hidden="true" className="hidden lg:block" />}
            </div>
          )}
        </Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </section>
    </div>
  );
}
