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

export type BlogPostSection = {
  id: string;
  title: string;
  paragraphs: string[];
  table?: BlogPostTable;
  subsections?: BlogPostSubsection[];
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
  image?: string;
  /** Overrides category default silo link when a post maps to a cluster page */
  siloLink?: { label: string; href: string };
  /** CMS SEO overrides (meta, canonical, robots, OG, Article dates). */
  seo?: BlogPostSeoFields;
  sections: BlogPostSection[];
  faqs?: BlogPostFaq[];
  /** Assessment link for this post, including campaign parameters when the brief requires them. */
  assessmentHref?: string;
};
