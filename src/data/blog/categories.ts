import type { PageSeoFields } from "@/data/seo/types";

/** CMS-shaped category record  -  pillar mapping lives here for M7 + T8. */
export type BlogCategory = {
  slug: string;
  name: string;
  /** 100–150 word intro for T8 archives */
  intro: string;
  /** Primary silo pillar (T8 required top link) */
  pillarHref: string;
  pillarLabel: string;
  /** Optional supporting pillars (e.g. lifestyle → conditions + rights) */
  supportingPillars?: { label: string; href: string }[];
  /** Optional CMS SEO overrides for category archives. */
  seo?: Partial<PageSeoFields>;
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "rights-housing",
    name: "Rights & Housing",
    pillarHref: "/rights/",
    pillarLabel: "Texas ESA Laws & Housing Rights",
    intro:
      "Fair housing rules, landlord requests, and Texas statutes shape how emotional support animal letters work in rental housing. These articles explain what a property manager may ask for, how House Bill 4164 sits next to the federal Fair Housing Act, and how to document a disability-related need without handing over a full medical chart. You will also find plain-language walkthroughs of no-pet policies, fees, denials, and the difference between an ESA and a task-trained service animal. Nothing here is legal advice. If a dispute is already underway, pair these guides with the rights overview and, when you need advice on your lease, a fair housing agency or housing attorney. Start with the Texas ESA laws pillar for the full map, then use the posts below for the detail you can take into a leasing office.",
  },
  {
    slug: "qualifying-conditions",
    name: "Qualifying Conditions",
    pillarHref: "/conditions/",
    pillarLabel: "Who Qualifies for an ESA in Texas",
    intro:
      "Eligibility for an ESA letter depends on a licensed clinician’s evaluation, not a fixed diagnosis list or an online quiz. These posts walk through how common mental health conditions are assessed in Texas, what therapists listen for during an interview, and how housing law interacts with documentation that actually comes from that visit. A diagnosis alone does not guarantee a letter, and the absence of a familiar label does not automatically end the conversation. Use the who-qualifies pillar for evaluation criteria and the condition guides, then read the articles here for practical questions people ask before they book an assessment. This archive is educational. It is not a promise that you will qualify.",
  },
  {
    slug: "texas-cities",
    name: "Texas Cities",
    pillarHref: "/locations/",
    pillarLabel: "ESA Letters by Texas City",
    intro:
      "Houston, Dallas, Austin, San Antonio, and Fort Worth do not share one rental market. Lease timing, student housing, HOA communities, and how property managers review paperwork all differ by city. Fair housing protections still apply statewide when you have legitimate documentation from a licensed provider. These articles cover what renters actually run into locally: competitive leasing seasons, campus-adjacent buildings, and how to present a letter without treating a city ordinance as a substitute for federal housing rules. Visit the locations pillar for every city page and its local detail, then use the posts here for renter-level tips. City differences never replace an individualized clinical evaluation.",
  },
  {
    slug: "esa-lifestyle-care",
    name: "ESA Lifestyle & Care",
    pillarHref: "/conditions/",
    pillarLabel: "Who Qualifies for an ESA in Texas",
    supportingPillars: [
      { label: "Texas ESA Laws & Housing Rights", href: "/rights/" },
    ],
    intro:
      "Daily life with an emotional support animal touches routines, shared housing, travel planning, and honest conversations with landlords or roommates. These articles stay practical: how to build a calm home rhythm, what to say when someone asks about your animal, and how care for the animal fits next to therapy rather than replacing it. Lifestyle writing is not a shortcut around clinical or legal requirements. An ESA is not a service animal, and a routine does not create housing rights by itself. For eligibility, start with the who-qualifies pillar. For disputes, fees, or whether a letter is valid, use the housing rights guides as supporting context. Read these posts as day-to-day support, then follow the pillar links when the question turns clinical or legal.",
  },
  {
    slug: "landlord-tenant-guides",
    name: "Landlord & Tenant Guides",
    pillarHref: "/rights/",
    pillarLabel: "Texas ESA Laws & Housing Rights",
    intro:
      "Landlords and tenants both need a clear process for reasonable accommodation requests. These guides turn Fair Housing Act expectations and Texas practice into checklists: what a letter should show, how to answer a request for more paperwork, and when a denial may or may not be lawful. They are written for the email you send on a Tuesday, not as a substitute for the full rights overview. The housing rights pillar is the starting point for statutes, exemptions, and complaint paths. Use this category when you already have a letter and need a scenario: a follow-up form, a pet-fee charge, or a manager who wants your entire chart. Document dates, keep copies, and get individualized legal help if the dispute escalates.",
  },
  {
    slug: "news-policy-updates",
    name: "News & Policy Updates",
    pillarHref: "/rights/",
    pillarLabel: "Texas ESA Laws & Housing Rights",
    intro:
      "Legislative changes, HUD guidance, and Texas enforcement trends change how leasing offices review emotional support animal letters. This category summarizes those shifts in plain language and points back to the rights pillar for the full legal context. Expect notes on documentation standards, fraud enforcement, and what a current letter from a licensed provider still needs to show. Articles here are informational. They are not legal advice, and they are not a forecast that any particular bill will pass. Pair a policy update with your own paperwork: license details on the letter, a real evaluation, and a renewal when the date gets stale. When a headline conflicts with your lease dispute, read the rights guide and talk with a qualified advisor before you rely on a news summary.",
  },
];

export const BLOG_CATEGORY_BY_SLUG = Object.fromEntries(
  BLOG_CATEGORIES.map((c) => [c.slug, c]),
) as Record<string, BlogCategory>;
