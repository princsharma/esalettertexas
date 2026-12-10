/**
 * Topic-matched high-resolution hero background photos (>= 1100px local assets).
 */
import { HERO_IMAGES } from "@/data/hero-images";
import { CONDITION_CLUSTERS, type ConditionClusterSlug } from "@/data/silos/conditions-clusters";
import { RIGHTS_CLUSTERS, type RightsClusterSlug } from "@/data/silos/rights-clusters";

export const PAGE_HERO = {
  /** Home — full hero */
  home: HERO_IMAGES.esaLetterHero,
  rights: "/images/your-rights-esa-bg.webp",
  conditions: "/images/hd/cat-hug.jpg",
  locations: "/images/cozy_living_room_pets.webp",
  city: "/images/residential_lease_keys.webp",
  requirements: "/images/woman_document_rounded.webp",
  cost: "/images/hd/dog-portrait.jpg",
  sampleLetter: "/images/hd/doc-sign.jpg",
  renewal: "/images/hd/home-keys.jpg",
  whatIsEsa: "/images/cozy_living_room_pets.webp",
  howToGet: "/images/fair house_act_2.webp",
  howItWorks: "/images/hd/doc-sign.jpg",
  faq: "/images/fair house_act_2.webp",
  aboutTherapists: "/images/your-rights-esa-bg.webp",
  blog: "/images/cozy_living_room_pets.webp",
  applyNow: "/images/hd/home-keys.jpg",
  contact: "/images/hd/doc-sign.jpg",
  legal: "/images/woman_document_rounded.webp",
} as const;

export function getRightsClusterHeroBackground(slug: string): string {
  const cluster = RIGHTS_CLUSTERS[slug as RightsClusterSlug];
  return cluster?.tocImage?.src ?? PAGE_HERO.rights;
}

export function getConditionClusterHeroBackground(slug: string): string {
  const cluster = CONDITION_CLUSTERS[slug as ConditionClusterSlug];
  return cluster?.tocImage?.src ?? PAGE_HERO.conditions;
}
