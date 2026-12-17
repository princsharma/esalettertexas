import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HEADER_CTA_HREF, HEADER_CTA_LABEL } from "@/data/nav";
import { SITE } from "@/data/site";

type FooterLink = { label: string; href: string };

const CORE_LINKS: FooterLink[] = [
  { label: "What Is an ESA Letter", href: "/what-is-an-esa-letter/" },
  { label: "How to Get One in Texas", href: "/how-to-get-an-esa-letter-in-texas/" },
  { label: "Requirements", href: "/requirements/" },
  { label: "Sample Letter", href: "/sample-letter/" },
  { label: "Cost", href: "/cost/" },
  { label: "Renewal", href: "/renewal/" },
];

const RIGHTS_LINKS: FooterLink[] = [
  { label: "Fair Housing Act", href: "/rights/fair-housing-act/" },
  { label: "HB 4164", href: "/rights/hb-4164-explained/" },
  { label: "ESA vs Service Animal", href: "/rights/esa-vs-service-animal/" },
  { label: "No-Pet Apartments", href: "/rights/no-pet-apartments/" },
  { label: "Landlord Denials", href: "/rights/landlord-denials/" },
];

const CONDITION_LINKS: FooterLink[] = [
  { label: "Anxiety", href: "/conditions/anxiety/" },
  { label: "Depression", href: "/conditions/depression/" },
  { label: "PTSD", href: "/conditions/ptsd/" },
  { label: "Panic Disorder", href: "/conditions/panic-disorder/" },
  { label: "Social Anxiety", href: "/conditions/social-anxiety/" },
  { label: "ADHD", href: "/conditions/adhd/" },
  { label: "See all conditions", href: "/conditions/" },
];

const COMPANY_LINKS: FooterLink[] = [
  { label: "About Our Therapists", href: "/about-our-therapists/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Disclaimer", href: "/disclaimer/" },
];

function FooterLinkItem({ link }: { link: FooterLink }) {
  return (
    <li>
      <Link
        href={link.href}
        className="group inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:text-brand-600 sm:text-[15px]"
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 flex-none rounded-full bg-brand-200 transition-colors duration-200 group-hover:bg-accent-500"
        />
        {link.label}
      </Link>
    </li>
  );
}

/**
 * Combined PawCare + Hulio Care Footer:
 * Deep Hulio forest backdrop (#1F3D16) wrapping a PawCare rounded white shelf card
 * (`1px` + `4px` bottom `#0E5C56` border) + Hulio's smooth repeating giant bottom ticker.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-800 pt-12 sm:pt-16">
      <Container>
        {/* PawCare signature rounded white shelf card */}
        <div className="paw-shelf-card rounded-[20px] bg-white p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_2fr] lg:gap-12">
            {/* Brand + primary CTA + socials */}
            <div className="flex flex-col justify-between gap-6">
              <div>
                <Link href="/" className="inline-flex items-center" aria-label="ESA Letter Texas, home">
                  <div className="relative h-12 w-[165px] flex-none">
                    <Image
                      src="/hero/ESALetterLogo.png"
                      alt="ESA Letter Texas"
                      fill
                      sizes="165px"
                      className="object-contain object-left"
                    />
                  </div>
                </Link>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-500 sm:text-base">
                  Confidential Emotional Support Animal evaluations reviewed by licensed Texas
                  therapists — HIPAA compliant and ready for Fair Housing Act verification.
                </p>

                <div className="mt-6">
                  <Button
                    href={HEADER_CTA_HREF}
                    size="md"
                    iconBadge={
                      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <rect x="3" y="4" width="14" height="13" rx="2.5" />
                        <path d="M3 8h14M7 2.5v3M13 2.5v3" strokeLinecap="round" />
                      </svg>
                    }
                  >
                    {HEADER_CTA_LABEL}
                  </Button>
                </div>
                <address className="mt-4 space-y-1.5 text-sm not-italic text-neutral-600">
                  <a
                    href={`tel:${SITE.phoneTel}`}
                    className="block font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p>
                    {SITE.streetAddress}
                    <br />
                    {SITE.addressLocality}, {SITE.addressRegion} {SITE.postalCode}
                    <br />
                    {SITE.addressCountry}
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {SITE.email}
                  </a>
                </address>
              </div>

            </div>

            {/* 4-column link directory */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <nav aria-label="Core">
                <p className="font-ui text-sm font-bold text-brand-600">Core</p>
                <ul className="mt-3.5 space-y-2.5">
                  {CORE_LINKS.map((link) => (
                    <FooterLinkItem key={link.label} link={link} />
                  ))}
                </ul>
              </nav>

              <nav aria-label="Your Rights">
                <p className="font-ui text-sm font-bold text-brand-600">Your Rights</p>
                <ul className="mt-3.5 space-y-2.5">
                  {RIGHTS_LINKS.map((link) => (
                    <FooterLinkItem key={link.label} link={link} />
                  ))}
                </ul>
              </nav>

              <nav aria-label="Qualifying Conditions">
                <p className="font-ui text-sm font-bold text-brand-600">Conditions</p>
                <ul className="mt-3.5 space-y-2.5">
                  {CONDITION_LINKS.map((link) => (
                    <FooterLinkItem key={link.label} link={link} />
                  ))}
                </ul>
              </nav>

              <nav aria-label="Company">
                <p className="font-ui text-sm font-bold text-brand-600">Company</p>
                <ul className="mt-3.5 space-y-2.5">
                  {COMPANY_LINKS.map((link) => (
                    <FooterLinkItem key={link.label} link={link} />
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-brand-200/70 pt-6 text-xs text-neutral-500 md:flex-row md:items-center">
            <p className="max-w-3xl leading-relaxed">
              <strong className="font-semibold text-neutral-800">Medical &amp; legal disclaimer:</strong>{" "}
              Content is educational only - not medical, psychiatric, or legal advice. ESA Letter Texas
              does not provide legal counsel. Eligibility and letter validity are determined solely by
              a licensed evaluating therapist after an individualized assessment. We do not sell ESA
              &ldquo;registration,&rdquo; certification, or instant approval. See{" "}
              <Link href="/disclaimer/" className="font-semibold text-brand-600 underline hover:text-brand-800">
                Disclaimer
              </Link>{" "}
              and Terms §7.4.
            </p>
            <p className="flex-none font-semibold text-neutral-800">&copy; {year} ESA Letter Texas</p>
          </div>
        </div>
      </Container>

      {/* Hulio Care signature repeating oversized brand ticker */}
      <div
        aria-hidden="true"
        className="marquee-wrapper mt-10 select-none overflow-hidden pb-[max(4.5rem,calc(1.5rem+env(safe-area-inset-bottom)))] md:pb-8"
      >
        <div className="animate-marquee-slow flex items-center gap-10 whitespace-nowrap font-ui text-[clamp(3.25rem,9vw,7.5rem)] font-bold leading-none tracking-tight text-white/90">
          <span>ESA Letter Texas &mdash;</span>
          <span className="text-brand-200/80">Licensed Care &mdash;</span>
          <span>ESA Letter Texas &mdash;</span>
          <span className="text-brand-200/80">Licensed Care &mdash;</span>
          <span>ESA Letter Texas &mdash;</span>
          <span className="text-brand-200/80">Licensed Care &mdash;</span>
          <span>ESA Letter Texas &mdash;</span>
          <span className="text-brand-200/80">Licensed Care &mdash;</span>
        </div>
      </div>
    </footer>
  );
}
