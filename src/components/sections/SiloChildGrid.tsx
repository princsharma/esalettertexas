import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export type SiloCard = { title: string; description: string; href: string; icon?: string };

const DEFAULT_PIN_ICON = "/icons/Texas Counties Served_1.webp";

/** Silo child-page grid with PawCare/Hulio bordered cards and smooth reveal stagger. */
export function SiloChildGrid({
  eyebrow,
  title,
  subhead,
  items,
  viewAllHref,
  viewAllLabel = "View all",
  variant = "default",
  scrollAnchorId = "locations",
}: {
  eyebrow?: string;
  title: ReactNode;
  subhead?: string;
  items: SiloCard[];
  viewAllHref?: string;
  viewAllLabel?: string;
  variant?: "default" | "location";
  scrollAnchorId?: string;
}) {
  const isLocation = variant === "location";

  return (
    <div id={scrollAnchorId} className="scroll-mt-24">
      <section className={`relative overflow-hidden section-py ${isLocation ? "bg-background" : "bg-white"}`}>
        <Container className="relative">
          <Reveal>
            <div className="flex flex-col items-center gap-4 text-center">
              <SectionHeading eyebrow={eyebrow} title={title} subhead={subhead} align="center" />
              {viewAllHref && (
                <Button href={viewAllHref} size="md" variant="tertiary">
                  <span>{viewAllLabel}</span>
                  <svg
                    className="btn-spin-icon h-3.5 w-3.5"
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
              )}
            </div>
          </Reveal>

          <div className="card-grid mt-10">
            {items.map((item, index) => (
              <Reveal key={item.href + item.title} delay={index * 55}>
                <Link
                  href={item.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-200 bg-white p-6 text-left shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-600 hover:shadow-card-hover"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                      isLocation ? "bg-accent-500" : "bg-brand-600"
                    }`}
                  />

                  {isLocation && (
                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 font-ui text-[10px] font-bold uppercase tracking-wide text-brand-700">
                      TX
                    </span>
                  )}

                  <div className="flex flex-1 items-start gap-3.5">
                    <span
                      className={`relative flex h-11 w-11 flex-none items-center justify-center rounded-full border font-ui text-sm font-bold transition-transform duration-300 group-hover:scale-110 ${
                        isLocation
                          ? "border-brand-700/20 bg-brand-600 text-white shadow-xs"
                          : "border-brand-200 bg-brand-50 text-brand-600"
                      }`}
                    >
                      {isLocation ? (
                        <Image
                          src={item.icon ?? DEFAULT_PIN_ICON}
                          alt="Location icon"
                          width={32}
                          height={32}
                          quality={95}
                          className="h-6 w-6 object-contain sm:h-7 sm:w-7"
                        />
                      ) : (
                        item.title.charAt(0)
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="content-card-title inline-block text-neutral-900 transition-colors group-hover:text-brand-600">
                        {item.title}
                      </h3>
                      <p className="content-card-body mt-1.5">{item.description}</p>
                    </div>
                  </div>

                  <span className="content-card-link mt-5 flex items-center gap-1.5 border-t border-brand-100 pt-3.5">
                    {isLocation ? "View city guide" : "Learn more"}
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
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
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
