import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { TOP_CONDITIONS } from "@/data/home";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const CONDITION_ICONS: Record<string, string> = {
  Anxiety: "/icons/anxity.webp",
  Depression: "/icons/dipresstion.webp",
  PTSD: "/icons/ptsd.webp",
  "Panic Disorder": "/icons/panic disoder.webp",
  "Social Anxiety": "/icons/SOCAIL anxity.webp",
  ADHD: "/icons/ADHD.webp",
};

/** Hulio sticky photo + PawCare mint-bordered qualifying conditions list. */
export default function ConditionsList() {
  return (
    <section id="conditions" className="scroll-mt-24 relative bg-white section-py">
      <Container className="relative grid items-start gap-10 text-neutral-950 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Do You Qualify?"
            title={
              <>
                Common Conditions That{" "}
                <span className="text-brand-600">Qualify for an ESA</span>
              </>
            }
            subhead="A wide range of mental health conditions may qualify you for an ESA letter. Explore the most common ones below."
          />

          <ul className="mt-8 space-y-3">
            {TOP_CONDITIONS.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-brand-200 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-card"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-600 transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-brand-50 ring-1 ring-brand-200 transition-transform duration-300 group-hover:scale-110">
                    <Image
                      src={CONDITION_ICONS[item.title]}
                      alt={`${item.title} condition icon`}
                      width={44}
                      height={44}
                      className="h-7 w-7 object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-ui font-bold text-neutral-900 transition-colors group-hover:text-brand-600">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-neutral-500">
                      {item.description}
                    </span>
                  </span>
                  <svg
                    className="h-4 w-4 flex-none text-brand-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-600"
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
                </Link>
              </li>
            ))}
          </ul>

          <Button href="/conditions/" size="md" variant="tertiary" className="mt-7">
            <span>View all conditions</span>
            <svg
              className="btn-spin-icon h-4 w-4"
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
          </Button>
        </Reveal>

        {/* Hulio Care sticky portrait column */}
        <Reveal delay={120} className="relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:mx-0">
          <div className="group relative aspect-[4/4.8] overflow-hidden rounded-[20px] border border-brand-200 shadow-photo">
            <Image
              src="/images/hd/cat-hug.jpg"
              alt="Texas resident holding their emotional support cat at home"
              fill
              quality={95}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-5 left-4 right-4 flex items-center gap-3 rounded-2xl border border-brand-200 bg-white p-4 shadow-card-hover sm:left-6 sm:right-auto">
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-brand-50 ring-1 ring-brand-200">
              <Image
                src="/icons/Legally Compliant Documentation.webp"
                alt="Legally compliant ESA documentation icon"
                width={40}
                height={40}
                className="h-7 w-7 object-contain"
              />
            </span>
            <div>
              <p className="font-ui text-sm font-bold text-neutral-900">Confidential evaluation</p>
              <p className="text-xs text-neutral-500">Reviewed 1-on-1 by a licensed TX therapist</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
