import type { BlogPostSeoFields } from "@/data/seo/types";

export type BlogPostTable = {
  columns: string[];
  rows: string[][];
};

export type BlogPostSubsection = {
  id: string;
  title: string;
  paragraphs: string[];
  variant?: "callout";
};

export type BlogPostImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type BlogPostCta = {
  title: string;
  subhead: string;
  label: string;
};

export type BlogPostSection = {
  id: string;
  title: string;
  paragraphs: string[];
  table?: BlogPostTable;
  subsections?: BlogPostSubsection[];
  /** In-article image shown after the section's opening paragraphs */
  image?: BlogPostImage;
  /** Show the post's `cta` after this section */
  showCta?: boolean;
  /** Render after the FAQ block (e.g. a conclusion) */
  afterFaqs?: boolean;
};

export type BlogPostFaq = {
  question: string;
  answer: string;
};

/** CMS-shaped post  -  flat URL `/blog/{slug}/` regardless of category. */
export type BlogPostRecord = {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  publishedAt: string;
  publishedDisplay: string;
  updatedDisplay?: string;
  /** Show the dated notice about HUD's May 2026 memo above the article */
  hudMemoNotice?: boolean;
  image?: string;
  /** Hero alt text; falls back to the title */
  imageAlt?: string;
  /** False when no clinician has reviewed the post: hides the reviewer box and credits the site as author. */
  clinicianReviewed?: boolean;
  /** Overrides category default silo link when a post maps to a cluster page */
  siloLink?: { label: string; href: string };
  /** CMS SEO overrides (meta, canonical, robots, OG, Article dates). */
  seo?: BlogPostSeoFields;
  sections: BlogPostSection[];
  faqs?: BlogPostFaq[];
  /** FAQ heading; defaults to "Frequently asked questions" */
  faqTitle?: string;
  /** In-article CTA copy, shown after sections with `showCta` and at the end of the article */
  cta?: BlogPostCta;
  /** Assessment link for this post, including campaign parameters when the brief requires them. */
  assessmentHref?: string;
};
