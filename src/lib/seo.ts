import type { Metadata } from "next";
import type { BlogPostRecord } from "@/data/blog/types";
import type { BlogCategory } from "@/data/blog/categories";
import { SITE, ogImageOrigin, siteOrigin } from "@/data/site";
import type { PageSeoFields, BlogPostSeoFields } from "@/data/seo/types";
import { BLOG_OG_IMAGE } from "@/data/seo/og-images";
import { STATIC_PAGE_SEO } from "@/data/seo/static-pages";

export function absoluteUrl(
  pathOrUrl: string,
  options?: { forOgImage?: boolean },
): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const base = (options?.forOgImage ? ogImageOrigin() : siteOrigin()).replace(
    /\/$/,
    "",
  );
  const rawPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  const path = options?.forOgImage
    ? rawPath
        .split("/")
        .map((segment) => encodeURIComponent(segment))
        .join("/")
    : rawPath;
  return `${base}${path}`;
}

function isDefaultOgImage(image?: string): boolean {
  return (
    !image ||
    image === SITE.defaultOgImage ||
    image === SITE.defaultOgImageFallback ||
    image === SITE.defaultOgImageSocial
  );
}

/** Relative path resolved with layout `metadataBase` (works in dev + production). */
function defaultSocialOgImage(): string {
  return SITE.defaultOgImageSocial;
}

function resolveOgImage(image?: string): string | URL {
  if (!isDefaultOgImage(image)) {
    return absoluteUrl(image!, { forOgImage: true });
  }
  return defaultSocialOgImage();
}

function buildOgImages(
  image?: string,
  alt?: string,
): NonNullable<Metadata["openGraph"]>["images"] {
  const altText = alt ?? SITE.defaultOgImageAlt;
  if (!isDefaultOgImage(image)) {
    const url = absoluteUrl(image!, { forOgImage: true });
    return [
      {
        url,
        alt: altText,
        type: url.toLowerCase().includes(".webp") ? "image/webp" : undefined,
      },
    ];
  }
  return [
    {
      url: defaultSocialOgImage(),
      alt: altText,
      type: "image/jpeg",
      width: SITE.defaultOgImageWidth,
      height: SITE.defaultOgImageHeight,
    },
  ];
}

function robotsFromOverride(robots?: PageSeoFields["robots"]): Metadata["robots"] {
  if (!robots) return undefined;
  return {
    index: robots.index,
    follow: robots.follow,
    noarchive: robots.noarchive,
    nosnippet: robots.nosnippet,
  };
}

/** Map CMS SEO fields to Next.js Metadata (canonical, robots, OG). */
export function buildPageMetadata(fields: PageSeoFields): Metadata {
  const canonical =
    fields.canonicalOverride ?? absoluteUrl(fields.canonicalPath);
  const ogTitle = fields.openGraph?.title ?? fields.metaTitle;
  const ogDescription = fields.openGraph?.description ?? fields.metaDescription;
  const ogImages = buildOgImages(
    fields.openGraph?.image,
    fields.openGraph?.image ? ogTitle : SITE.defaultOgImageAlt,
  );

  const ogType =
    fields.openGraph?.type === "product"
      ? "website"
      : (fields.openGraph?.type ?? "website");

  return {
    title: fields.metaTitle,
    description: fields.metaDescription,
    alternates: { canonical },
    robots: robotsFromOverride(fields.robots),
    openGraph: {
      type: ogType,
      locale: SITE.locale,
      siteName: SITE.name,
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [resolveOgImage(fields.openGraph?.image)],
    },
  };
}

/** Lookup static marketing/support page SEO by canonical path. */
export function pageMetadata(canonicalPath: string): Metadata {
  const fields = STATIC_PAGE_SEO[canonicalPath];
  if (!fields) {
    throw new Error(`Missing STATIC_PAGE_SEO entry for ${canonicalPath}`);
  }
  return buildPageMetadata(fields);
}

export function buildBlogPostMetadata(post: BlogPostRecord): Metadata {
  const seo: BlogPostSeoFields | undefined = post.seo;
  const fields: PageSeoFields = {
    metaTitle: seo?.metaTitle ?? `${post.title} | ESA Letter Texas`,
    metaDescription: seo?.metaDescription ?? post.excerpt,
    canonicalPath: `/blog/${post.slug}/`,
    canonicalOverride: seo?.canonicalOverride,
    robots: seo?.robots,
    openGraph: {
      ...seo?.openGraph,
      /** Existing blog card. A post-specific image wins when one is set. */
      image: seo?.openGraph?.image ?? BLOG_OG_IMAGE,
    },
    schemaTypeOverride: seo?.schemaTypeOverride ?? "Article",
  };
  return buildPageMetadata(fields);
}

export function buildBlogCategoryMetadata(category: BlogCategory): Metadata {
  const canonicalPath = `/blog/category/${category.slug}/`;
  const fromRegistry = STATIC_PAGE_SEO[canonicalPath];
  if (fromRegistry) {
    return buildPageMetadata(fromRegistry);
  }
  return buildPageMetadata({
    ...(category.seo ?? {}),
    metaTitle: category.seo?.metaTitle ?? `${category.name} | ESA Letter Texas Blog`,
    metaDescription: category.seo?.metaDescription ?? category.intro.slice(0, 155),
    canonicalPath,
    schemaTypeOverride: category.seo?.schemaTypeOverride ?? "WebPage",
  });
}

/** Google Search Console HTML-tag verification. Env overrides the checked-in token. */
const GOOGLE_SITE_VERIFICATION = "rSWkeB1HBTzV59Sb4SiVBwiLk0jgqZnc-7kQJiKEgZ8";

/** Root layout defaults — individual routes override via `pageMetadata` or `buildPageMetadata`. */
export function rootLayoutMetadata(): Metadata {
  const googleVerification =
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || GOOGLE_SITE_VERIFICATION;
  return {
    metadataBase: new URL(siteOrigin()),
    ...buildPageMetadata(STATIC_PAGE_SEO["/"]),
    verification: { google: googleVerification },
  };
}
