export type TeamLicenseInfo = {
  type: string;
  fullTitle: string;
  practiceLevel: string;
  experience: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  credential: string;
  roleTitle: string;
  tagline: string;
  /** Optional two-line break for card tagline (full phrase stays in `tagline` for SEO/a11y). */
  taglineLines?: readonly [string, string];
  bio: string;
  /** Optional four-line break for team card bio (full text stays in `bio` for SEO/a11y). */
  bioLines?: readonly [string, string, string, string];
  longBio: string[];
  philosophy: string;
  licensedIn: string;
  /** Shorter list for team cards. */
  focusAreas: string[];
  /** Expanded labels for profile “Areas of focus” grid. */
  profileFocusAreas: string[];
  license: TeamLicenseInfo;
  statesServed: string[];
  image: string;
};

export const TEAM: TeamMember[] = [
  {
    slug: "robert-staaf",
    name: "Robert Staaf",
    credential: "LCSW",
    roleTitle: "Licensed Clinical Social Worker & Therapist",
    tagline: "Licensed Clinical Social Worker",
    taglineLines: ["Licensed Clinical", "Social Worker"],
    bio: "Licensed clinical social worker. Texas housing letters from this site list a Texas license a landlord can check. Pet owner and advocate for animal-assisted mental health treatment.",
    longBio: [
      "Robert Staaf is a Licensed Clinical Social Worker. On this Texas site, a housing letter is issued only when the evaluating clinician holds a Texas license the landlord can look up. He evaluates whether an emotional support animal is a reasonable part of a client’s care plan, without shortcuts, registries, or one-size-fits-all letters.",
      "His practice emphasizes clear documentation landlords can verify, trauma-informed interviewing, and honest clinical judgment when a letter is not appropriate. Robert is also a pet owner and understands how animals support daily functioning for many Texas renters.",
      "When you complete an assessment routed to Robert’s review queue, you receive the same standard of individualized evaluation we describe across ESA Letter Texas: license details on letterhead, dated signature, and housing-ready language aligned with Texas expectations.",
    ],
    philosophy:
      "A valid ESA letter starts with a real clinical relationship - not a checkout flow. My job is to document disability-related need clearly and ethically so your housing rights are supported by evidence, not marketing.",
    licensedIn: "Texas",
    focusAreas: ["Anxiety", "Stress", "Emotional well-being"],
    profileFocusAreas: [
      "Anxiety",
      "Depression",
      "PTSD",
      "Stress management",
      "Mental wellness support",
      "ESA evaluations",
      "Housing ESA documentation",
    ],
    license: {
      type: "LCSW",
      fullTitle: "Licensed Clinical Social Worker",
      practiceLevel: "Clinical",
      experience: "10+ years",
    },
    statesServed: ["Texas"],
    image: "/doctors/robert-staaf.webp",
  },
  {
    slug: "leslie-k-gamble",
    name: "Leslie K. Gamble",
    credential: "LCSW",
    roleTitle: "Licensed Clinical Social Worker",
    tagline: "Licensed Clinical Social Worker",
    taglineLines: ["Licensed Clinical", "Social Worker"],
    bio:
      "Licensed therapist with 13 years of healthcare experience serving individuals, couples, and families with flexible, goal-focused care.",
    bioLines: [
      "Licensed therapist with",
      "13 years of healthcare experience",
      "serving individuals, couples, and",
      "families with flexible, goal-focused care.",
    ],
    longBio: [
      "Leslie K. Gamble is a Licensed Clinical Social Worker with more than a decade of experience across healthcare settings. She works with adults navigating anxiety, depression, PTSD, and life transitions - often where stable housing and an emotional support animal are part of the conversation.",
      "Leslie’s evaluations focus on functional impact: sleep, relationships, work, and safety at home. She issues letters only when clinical criteria support a disability-related need and explains limitations plainly when they do not.",
      "Clients appreciate her direct communication style and letters that avoid unnecessary clinical detail while still meeting fair housing documentation expectations.",
    ],
    philosophy:
      "Compassion and rigor belong in the same room. I will never sign a letter I cannot defend in a chart review - and I will always treat your story with confidentiality and respect.",
    licensedIn: "Texas",
    focusAreas: ["Anxiety", "Depression", "PTSD", "ESA Evaluations"],
    profileFocusAreas: [
      "Anxiety",
      "Depression",
      "PTSD",
      "Stress management",
      "Mental wellness support",
      "ESA evaluations",
      "Housing ESA documentation",
    ],
    license: {
      type: "LCSW",
      fullTitle: "Licensed Clinical Social Worker",
      practiceLevel: "Clinical",
      experience: "13+ years",
    },
    statesServed: ["Texas"],
    image: "/doctors/leslie-k.-gamble.webp",
  },
  {
    slug: "gaurav-patel",
    name: "Gaurav Patel",
    credential: "MD",
    roleTitle: "Family Medicine Physician",
    tagline: "Family Medicine Physician",
    taglineLines: ["Family Medicine", "Physician"],
    bio: "Board-certified family medicine physician with experience providing evidence-based, patient-focused care across inpatient, urgent care, outpatient, and telemedicine settings.",
    longBio: [
      "Gaurav Patel is a board-certified family medicine physician who brings primary-care breadth to ESA evaluations when medical context matters alongside mental health needs. He has practiced in inpatient, urgent care, outpatient, and telemedicine environments.",
      "His assessments consider whole-person health - chronic conditions, sleep, mood, and how home environment affects recovery - before determining whether an emotional support animal recommendation is clinically appropriate.",
      "Letters issued under his review include standard licensure identifiers and are formatted for landlord verification without exposing protected health information beyond what housing law allows.",
    ],
    philosophy:
      "Evidence-based medicine applies to every letter I sign. If an ESA supports your treatment plan, we document that need carefully; if it does not, we discuss alternatives honestly.",
    licensedIn: "Texas",
    focusAreas: ["Depression", "Anxiety", "Chronic conditions", "Sleep concerns"],
    profileFocusAreas: [
      "Depression",
      "Anxiety",
      "Chronic conditions",
      "Sleep concerns",
      "Telemedicine",
      "Primary care",
      "ESA evaluations",
    ],
    license: {
      type: "MD",
      fullTitle: "Family Medicine Physician",
      practiceLevel: "Clinical",
      experience: "Board-certified",
    },
    statesServed: ["Texas"],
    image: "/doctors/-dr-gaurav-patel.webp",
  },
];

export const TEAM_BY_SLUG = Object.fromEntries(TEAM.map((m) => [m.slug, m])) as Record<
  string,
  TeamMember
>;

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_BY_SLUG[slug];
}

/** Profile page for a clinician credited on a page, matched by name. */
export function getProfileHref(name: string): string | undefined {
  const member = TEAM.find((m) => m.name === name);
  return member && `/about-our-therapists/${member.slug}/`;
}

export function getTeamSlugs(): string[] {
  return TEAM.map((m) => m.slug);
}
