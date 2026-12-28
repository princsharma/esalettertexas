import type { BlogPost, FaqItem, RelatedLink, SiloCard } from "@/components/sections";
import { getPostsForPillarM7 } from "@/lib/blog";
import type { TocItem } from "@/components/sections";

export const RIGHTS_PILLAR_PATH = "/rights/";

export const RIGHTS_REVIEWER = {
  name: "Robert Staaf",
  credentials: "LCSW",
  licenseState: "Texas",
  reviewedDate: "September 2026",
  avatarSrc: "/doctors/robert-staaf.webp",
};

export const RIGHTS_CLUSTER_CARDS: SiloCard[] = [
  {
    title: "The Fair Housing Act and Your ESA",
    description: "What the FHA covers, reasonable accommodation, and HUD enforcement.",
    href: "/rights/fair-housing-act/",
  },
  {
    title: "Texas HB 4164 Explained",
    description: "Penalties for fraud, valid letters, and a renter compliance checklist.",
    href: "/rights/hb-4164-explained/",
  },
  {
    title: "ESA vs. Service Animal",
    description: "Legal definitions, access rights, and common confusion cleared up.",
    href: "/rights/esa-vs-service-animal/",
  },
  {
    title: "ESAs in No-Pet Apartments",
    description: "Why no-pet policies don't apply and how to request accommodation.",
    href: "/rights/no-pet-apartments/",
  },
  {
    title: "HOAs and Emotional Support Animals",
    description: "HOA authority limits and what to do if the HOA refuses.",
    href: "/rights/hoa-rules/",
  },
  {
    title: "Breed and Size Restrictions",
    description: "Why pet limits are overridden and the direct-threat exception.",
    href: "/rights/breed-and-size-restrictions/",
  },
  {
    title: "What to Do If a Landlord Denies Your ESA",
    description: "Denial reasons, response steps, and complaint options.",
    href: "/rights/landlord-denials/",
  },
  {
    title: "Pet Deposits and Fees",
    description: "Pet rent and deposits after HUD's 2026 memo, and how to dispute a fee.",
    href: "/rights/pet-deposits-and-fees/",
  },
  {
    title: "Moving With an ESA",
    description: "Transferring rights, new lease paperwork, and timing checklist.",
    href: "/rights/moving-with-an-esa/",
  },
  {
    title: "ESAs in College Dorms",
    description: "University housing under the FHA and the Texas request process.",
    href: "/rights/college-dorm-esa/",
  },
  {
    title: "Why ESA Registries Aren't Valid",
    description: "How registries mislead renters and what documentation actually counts.",
    href: "/rights/fake-registries-warning/",
  },
];

export const RIGHTS_PILLAR_TOC: TocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "fair-housing-overview", label: "Fair Housing Act overview" },
  { id: "hb-4164-overview", label: "HB 4164 overview" },
  { id: "landlord-rules", label: "What landlords can and cannot do" },
];

export const RIGHTS_PILLAR_RELATED: RelatedLink[] = [
  { label: "Fair Housing Act and Your ESA", href: "/rights/fair-housing-act/" },
  { label: "Texas HB 4164 Explained", href: "/rights/hb-4164-explained/" },
  { label: "If a Landlord Denies Your ESA", href: "/rights/landlord-denials/" },
  { label: "Texas ESA Letter Requirements", href: "/requirements/" },
];

export const RIGHTS_PILLAR_FAQS: FaqItem[] = [
  {
    question: "Does Texas have its own ESA housing law besides the FHA?",
    answer:
      "Yes. The Texas Fair Housing Act, Chapter 301 of the Property Code, has its own reasonable-accommodation rule. It does not mention ESAs by name. House Bill 4164 is separate: it penalizes misrepresenting an animal as a trained assistance or service animal and does not set housing letter rules.",
  },
  {
    question: "Can a landlord in Texas refuse my ESA because of a no-pets rule?",
    answer:
      "A no-pets policy does not stop you from requesting an exception, and a covered landlord should consider it on the facts. But approval is not automatic. Since May 2026, HUD no longer presumes that requests for untrained ESAs are reasonable.",
  },
  {
    question: "Can my landlord charge a pet deposit for an ESA?",
    answer:
      "It depends. HUD withdrew its blanket guidance against pet fees for assistance animals, so your lease, applicable law, and the facts of your request matter. You can ask for a waiver. Landlords may charge for actual damage in any case.",
  },
  {
    question: "Where do I file a housing discrimination complaint in Texas?",
    answer:
      "You can file with HUD's Office of Fair Housing and Equal Opportunity or with the Texas Workforce Commission Civil Rights Division, typically within one year of the alleged discrimination. Under its May 2026 memo, HUD is less likely to pursue complaints about untrained ESAs.",
  },
];

export const RIGHTS_BLOG_POSTS: BlogPost[] = getPostsForPillarM7(RIGHTS_PILLAR_PATH, 4);

export const ESA_VS_SERVICE_COMPARISON = {
  columns: ["Emotional Support Animal (ESA)", "Service Animal"],
  rows: [
    { label: "Primary purpose", values: ["Emotional support & companionship", "Perform specific tasks for a disability"] },
    { label: "Training required", values: ["No special training", "Task-trained for handler's disability"] },
    { label: "HUD view of housing requests (May 2026)", values: ["Not presumptively reasonable", "Presumptively reasonable if task-trained"] },
    { label: "Public access (stores, restaurants)", values: [false, true] },
    { label: "Air travel (current DOT rules)", values: [false, true] },
    { label: "Typical documentation", values: ["ESA letter from licensed provider", "No federal letter required; behavior proves status"] },
  ],
  caption: "Comparison of ESAs and service animals under common U.S. rules",
};
