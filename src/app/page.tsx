import { JsonLd } from "@/components/seo/JsonLd";
import {
  Hero,
  TrustBar,
  StatsStrip,
  TeamGrid,
  // ProcessSteps,
  SimpleStepsCascade,
  WhyChooseUs,
  // ClinicianHighlightsSlider,
  ReviewsMarquee,
  SiloChildGrid,
  CtaBand,
  FaqAccordion,
  BlogGrid,
  PricingShot,
} from "@/components/sections";
import { CITIES, FAQS, BLOG_POSTS } from "@/data/home";
import ESALetterIntro from "@/components/sections/ESALetterIntro";
import ConditionsList from "@/components/sections/ConditionsList";
import TexasRights from "@/components/sections/TexasRights";
import { HERO_IMAGES } from "@/data/hero-images";
import { esaLetterProductSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/seo";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

const CITY_ICONS: Record<string, string> = {
  Austin: "/icons/austin.webp",
  Houston: "/icons/huoston.webp",
  Dallas: "/icons/dallas.webp",
  "San Antonio": "/icons/san antonio.webp",
  "Fort Worth": "/icons/forth worth.webp",
};

export default function Home() {
  return (
    <>
      <JsonLd data={esaLetterProductSchema(absoluteUrl("/cost/"))} />
      <Hero
        image={HERO_IMAGES.esaLetterHero}
        eyebrow="Texas · Licensed Therapists"
        title="ESA Letter Texas"
        subhead="Get a legitimate Emotional Support Animal letter after a Texas-licensed clinician completes your evaluation. Confidential intake online. A letter is issued only when it is clinically appropriate."
        ctaLabel="Apply Now"
        ctaHref={TEXAS_SURVEY_URL}
        secondaryCtaLabel="See how it works"
        secondaryCtaHref="#how-it-works"
        trustBadges={[
          { label: "Licensed TX therapists", icon: "/icons/Licensed TX therapists_1.webp" },
          { label: "HIPAA compliant", icon: "/icons/HIPAA compliant_1.webp" },
          { label: "Moneyback guarantee", icon: "/icons/Moneyback Guarantee.webp" },
        ]}
      />
      <TrustBar />
      <SimpleStepsCascade />
      <StatsStrip />
      {/* <ProcessSteps /> */}
      <TeamGrid />
      <TexasRights />
      <WhyChooseUs />
      {/* <ClinicianHighlightsSlider /> */}
      <ReviewsMarquee />
      <ESALetterIntro />
      <ConditionsList />
      <PricingShot />

      <div id="apply" className="scroll-mt-24">
        <CtaBand
          title="Ready to Get Your ESA Letter?"
          subhead="Start a confidential assessment. A licensed clinician decides whether a letter is appropriate. Most reviewed letters are ready within 24–48 hours."
          ctaHref={TEXAS_SURVEY_URL}
          showLetter
        />
      </div>

      <SiloChildGrid
        eyebrow="Where We Serve"
        title={
          <>
            ESA Letters <span className="text-brand-600">Across Texas</span>
          </>
        }
        subhead="Local ESA housing rules and resources for major Texas cities."
        items={CITIES.map((city) => ({ ...city, icon: CITY_ICONS[city.title] }))}
        viewAllHref="/locations/"
        viewAllLabel="View all cities"
        variant="location"
      />

      <FaqAccordion
        items={FAQS}
        showPhoto
        title={
          <>
            Frequently Asked Questions{" "}
            <span className="text-brand-600">About ESA Letter Texas</span>
          </>
        }
      />

      <BlogGrid
        posts={BLOG_POSTS}
        subhead="Guides and Texas-specific legal breakdowns to help you navigate the ESA process with confidence."
      />

      <CtaBand
        title="Get Your ESA Letter in as Little as 24 Hours"
        subhead="Licensed Texas therapists. HIPAA compliant. Moneyback guarantee."
        ctaLabel="Apply Now"
        ctaHref={TEXAS_SURVEY_URL}
        showSteps
      />
    </>
  );
}
