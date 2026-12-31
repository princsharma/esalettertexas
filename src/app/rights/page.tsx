import { LegalSources } from "@/components/sections/LegalSources";
import { RIGHTS_PILLAR_SOURCES } from "@/data/silos/legal-sources";
import { pageMetadata } from "@/lib/seo";
import {
  Hero,
  ArticleLayout,
  ArticleSection,
  SiloChildGrid,
  BlogGrid,
  FaqAccordion,
  CtaBand,
  Breadcrumbs,
} from "@/components/sections";
import { HudMemoNotice } from "@/components/sections/HudMemoNotice";
import { PAGE_HERO } from "@/data/page-heroes";
import {
  RIGHTS_BLOG_POSTS,
  RIGHTS_CLUSTER_CARDS,
  RIGHTS_PILLAR_FAQS,
  RIGHTS_PILLAR_RELATED,
  RIGHTS_PILLAR_TOC,
  RIGHTS_REVIEWER,
} from "@/data/silos/rights";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

export const metadata = pageMetadata("/rights/");

export default function RightsPillarPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Texas ESA Laws & Housing Rights" }]}
      />

      <Hero
        variant="compact"
        eyebrow="ESA Letter Texas · Housing Rights"
        title="Texas ESA Laws & Housing Rights"
        subhead="Federal fair housing rules and Texas HB 4164—what they mean for renters, HOAs, and college housing."
        ctaLabel="Apply Now"
        ctaHref={TEXAS_SURVEY_URL}
        secondaryCtaLabel="Letter requirements"
        secondaryCtaHref="/requirements/"
        backgroundImage={PAGE_HERO.rights}
      />

      <ArticleLayout
        toc={RIGHTS_PILLAR_TOC}
        tocImage={{ src: "/images/your-rights-esa-bg.webp", alt: "Texas ESA housing rights" }}
        related={RIGHTS_PILLAR_RELATED}
        author={RIGHTS_REVIEWER}
        sidebarStickToColumn
      >
        <div className="not-prose">
          <HudMemoNotice />
        </div>

        <ArticleSection id="overview" index={1} title="Overview">
          <p>
            Texas renters with emotional support animals can request a reasonable accommodation under
            two laws: the federal Fair Housing Act (FHA) and the Texas Fair Housing Act, Chapter 301
            of the Property Code. Texas House Bill 4164 is separate and penalizes passing off an
            untrained animal as a service animal. With a disability-related need and a letter from a
            licensed provider, you can ask for an exception to no-pet rules, breed restrictions, or
            pet fees. Approval is not automatic.
          </p>
          <p>
            This hub explains what housing providers may ask for, where they overstep, and how to
            respond if a landlord or HOA denies your animal. Use the guides below for deep dives on
            the FHA, HB 4164, college dorms, moving, and more. Nothing here is legal advice—when a
            dispute escalates, document everything and consult HUD, the Texas Workforce Commission,
            or a fair housing attorney.
          </p>
        </ArticleSection>

        <ArticleSection id="fair-housing-overview" index={2} title="Fair Housing Act Overview">
          <p>
            The FHA prohibits disability discrimination in most rental housing. It requires
            covered landlords to make reasonable accommodations that may be necessary for a person
            with a disability. The Act does not mention emotional support animals, and since May 2026
            HUD no longer presumes that a request for an untrained ESA is reasonable. You can still
            ask for an exception to a &quot;no pets&quot; clause, and it should be assessed on its facts.
          </p>
          <p>
            Landlords may request reliable documentation—typically a letter from a licensed mental
            health professional or physician—and you generally should not have to provide full medical
            records. No government registry ID exists. Learn more in our{" "}
            <a href="/rights/fair-housing-act/" className="font-semibold text-brand-700 hover:text-brand-800">
              Fair Housing Act guide
            </a>
            .
          </p>
        </ArticleSection>

        <div className="!mt-0 not-prose">
          <CtaBand
            title="Secure Housing With a Compliant Letter"
            subhead="Signed by a licensed Texas therapist—built for landlord review."
            ctaLabel="Start Your Assessment"
            ctaHref={TEXAS_SURVEY_URL}
          />
        </div>

        <ArticleSection id="hb-4164-overview" index={3} title="HB 4164 Overview">
          <p>
            Texas HB 4164, effective September 1, 2023, is a misdemeanor for representing an animal
            as a trained assistance or service animal when it is not. It does not set ESA letter
            rules or limit what a landlord may ask for under the Fair Housing Act. Housing requests
            still need a real clinical evaluation and a dated letter.
          </p>
          <p>
            Read the enrolled-bill summary in{" "}
            <a href="/rights/hb-4164-explained/" className="font-semibold text-brand-700 hover:text-brand-800">
              Texas HB 4164 Explained
            </a>
            . Registry cards are not housing documentation under the Fair Housing Act.
          </p>
        </ArticleSection>

        <ArticleSection id="landlord-rules" index={4} title="What Landlords Can and Cannot Do">
          <p>
            <strong>Can:</strong> Ask for a compliant provider letter, verify license status, set
            conduct rules (leash, waste cleanup), and deny if a specific animal poses a direct threat
            or causes substantial damage that cannot be mitigated.
          </p>
          <p>
            <strong>Cannot:</strong> Refuse a reasonable accommodation that the law requires,
            retaliate because you asked for one, or ignore the terms of your current lease.
          </p>
          <p>
            <strong>Depends on the facts:</strong> Pet rent, deposits, and breed or size limits for
            an untrained ESA. HUD withdrew its blanket guidance on these in 2025. See{" "}
            <a href="/rights/landlord-denials/" className="font-semibold text-brand-700 hover:text-brand-800">
              landlord denials
            </a>{" "}
            and{" "}
            <a href="/rights/pet-deposits-and-fees/" className="font-semibold text-brand-700 hover:text-brand-800">
              pet fees
            </a>{" "}
            for next steps.
          </p>
        </ArticleSection>

        <div className="!mt-0 not-prose">
          <LegalSources sources={RIGHTS_PILLAR_SOURCES} />
        </div>
      </ArticleLayout>

      <SiloChildGrid
        eyebrow="Housing rights library"
        title="Explore Every Texas ESA Housing Topic"
        subhead="In-depth guides on FHA rules, HOAs, college housing, scams, and more."
        items={RIGHTS_CLUSTER_CARDS}
        scrollAnchorId="rights-guides"
      />

      <BlogGrid
        posts={RIGHTS_BLOG_POSTS}
        title="Latest From the Blog"
        subhead="Rights and housing articles for Texas ESA owners."
      />

      <FaqAccordion items={RIGHTS_PILLAR_FAQS} title="Texas ESA Housing Rights FAQ" />

      <CtaBand
        id="final-cta"
        title="Get Your ESA Letter in as Little as 24 Hours"
        subhead="Licensed Texas therapists. HIPAA compliant. Moneyback guarantee."
        ctaLabel="Apply Now"
        ctaHref={TEXAS_SURVEY_URL}
        showSteps
      />
    </>
  );
}
