import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

type WhyItem = {
  title: string;
  description: string;
  icon: string;
  tags: [string, string];
};

const WHY_ITEMS: WhyItem[] = [
  {
    title: "Licensed Professionals",
    description:
      "Every evaluation is conducted by an independent, licensed Texas mental health professional authorized to assess ESA eligibility.",
    icon: "/icons/Licensed Professionals.webp",
    tags: ["TX Licensed", "Clinical Review"],
  },
  {
    title: "Fast, Simple Process",
    description:
      "Complete your assessment online in minutes and receive your reviewed letter in as little as 24–48 hours with zero office visits.",
    icon: "/icons/fast-simple-process.webp",
    tags: ["Online Intake", "24–48hr Delivery"],
  },
  {
    title: "100% Confidential & HIPAA Compliant",
    description:
      "Your personal answers and medical details are encrypted and protected under HIPAA at every step from intake to PDF delivery.",
    icon: "/icons/hipaa-confidential.webp",
    tags: ["HIPAA Protected", "Encrypted"],
  },
  {
    title: "Legally Compliant Documentation",
    description:
      "Letters align with the federal Fair Housing Act and Texas HB 4164 standards so landlords and HOAs can verify legitimacy.",
    icon: "/icons/Legally Compliant Documentation.webp",
    tags: ["Fair Housing Act", "TX HB 4164"],
  },
  {
    title: "Moneyback Guarantee",
    description:
      "If your evaluating therapist determines you do not qualify after review, you receive a full refund with zero hassle.",
    icon: "/icons/Moneyback Guarantee.webp",
    tags: ["Risk-Free", "Full Refund"],
  },
  {
    title: "Ongoing Verification Support",
    description:
      "Need landlord or property manager verification? Our support team provides responsive verification and annual renewal reminders.",
    icon: "/icons/ongoing-support.webp",
    tags: ["Landlord Support", "Renewals"],
  },
];

function WhyCard({ item, index }: { item: WhyItem; index: number }) {
  return (
    <Reveal
      as="li"
      delay={index * 65}
      className="group flex h-full flex-col justify-between gap-5 rounded-2xl border border-brand-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-600 hover:shadow-card-hover sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-100 ring-1 ring-brand-200 transition-transform duration-300 group-hover:scale-105">
            <Image
              src={item.icon}
              alt={`${item.title} icon`}
              width={44}
              height={44}
              className="h-8 w-8 object-contain"
            />
          </span>

          {/* PawCare warm coral check badge */}
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-white shadow-xs transition-transform duration-300 group-hover:scale-110"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M16.7 5.3a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.3 9.5a1 1 0 111.4-1.4l3.9 3.9 6.7-6.7a1 1 0 011.4 0z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </div>

        <h3 className="text-h3 mt-5 text-neutral-900">{item.title}</h3>
        <p className="text-body mt-2 text-neutral-600">{item.description}</p>
      </div>

      {/* PawCare bottom dual tags */}
      <div className="flex flex-wrap items-center gap-2 border-t border-brand-100 pt-4">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50/70 px-3 py-1 font-ui text-xs font-semibold text-brand-700"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
            {tag}
          </span>
        ))}
      </div>
    </Reveal>
  );
}

/** PawCare 6-card benefits grid with coral check badges and pill tags. */
export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-background section-py">
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title={
              <>
                Why Texans Choose{" "}
                <span className="text-brand-600">ESA Letter Texas</span>
              </>
            }
            subhead="We make online ESA evaluations straightforward, private, and aligned with Texas law — here is what sets our clinical process apart."
            align="center"
          />
        </Reveal>

        <ul className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_ITEMS.map((item, index) => (
            <WhyCard key={item.title} item={item} index={index} />
          ))}
        </ul>

        <Reveal delay={160} className="mt-10 flex justify-center">
          <Button
            href={TEXAS_SURVEY_URL}
            size="lg"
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
            Start Your Assessment
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
