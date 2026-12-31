import type { BlogPostRecord } from "@/data/blog/types";
import { CONDITIONS_REVIEWER } from "@/data/silos/conditions";
import { ESA_LETTER_OFFER } from "@/data/pricing";
import { CLIENT_RATING, REVIEWS } from "@/data/reviews";
import { getProfileHref } from "@/data/team";
import { SITE } from "@/data/site";
import type { FaqItem } from "@/components/sections";
import type { ProcessStep } from "@/data/process-steps";
import { absoluteUrl } from "@/lib/seo";

const ORG_ID = `${SITE.url.replace(/\/$/, "")}/#organization`;
const PRODUCT_ID = `${SITE.url.replace(/\/$/, "")}/#esa-letter-assessment`;

/** Photos already shown with the offer (home hero, pricing, cost hero). */
const PRODUCT_IMAGES = [
  "/hero/ESALetterHero.webp",
  "/images/cozy_living_room_pets.webp",
  "/images/hd/dog-portrait.jpg",
] as const;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.legalName,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.addressLocality,
      addressRegion: SITE.addressRegion,
      postalCode: SITE.postalCode,
      addressCountry: "US",
    },
    areaServed: { "@type": "State", name: "Texas" },
  };
}

export function webSiteSchema() {
  const base = SITE.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${base}/search/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbListSchema(
  items: { label: string; href?: string }[],
  currentPagePath?: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => {
      const isLast = i === items.length - 1;
      const itemUrl = item.href
        ? absoluteUrl(item.href)
        : isLast && currentPagePath
          ? absoluteUrl(currentPagePath)
          : undefined;
      return {
        "@type": "ListItem",
        position: i + 1,
        name: item.label,
        ...(itemUrl ? { item: itemUrl } : {}),
      };
    }),
  };
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function articleSchema(post: BlogPostRecord, pageUrl: string) {
  const modified =
    post.seo?.dateModified ??
    (post.updatedDisplay
      ? new Date(`${post.updatedDisplay} UTC`).toISOString().slice(0, 10)
      : post.publishedAt);
  const reviewerHref = getProfileHref(CONDITIONS_REVIEWER.name);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: modified,
    author:
      post.clinicianReviewed === false
        ? { "@type": "Organization", "@id": ORG_ID, name: SITE.name, url: SITE.url }
        : {
            "@type": "Person",
            name: CONDITIONS_REVIEWER.name,
            jobTitle: CONDITIONS_REVIEWER.credentials,
            ...(reviewerHref ? { url: absoluteUrl(reviewerHref) } : {}),
          },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: pageUrl,
    image: post.image ? [absoluteUrl(post.image)] : undefined,
  };
}

export function howToSchema(
  name: string,
  description: string,
  steps: ProcessStep[],
  pageUrl: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    url: pageUrl,
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.description,
    })),
  };
}

export function esaLetterProductSchema(pageUrl: string) {
  const refundPolicyUrl = absoluteUrl("/cost/#refund-policy");
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": PRODUCT_ID,
    name: ESA_LETTER_OFFER.name,
    description:
      "Confidential ESA assessment reviewed by a licensed Texas mental health professional when clinically appropriate. Digital delivery, typically within 24–48 hours.",
    image: PRODUCT_IMAGES.map((src) => absoluteUrl(src)),
    url: pageUrl,
    brand: { "@type": "Brand", name: SITE.name },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: CLIENT_RATING.ratingValue,
      bestRating: CLIENT_RATING.bestRating,
      worstRating: CLIENT_RATING.worstRating,
      ratingCount: CLIENT_RATING.ratingCount,
    },
    review: REVIEWS.map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: review.author },
      reviewBody: review.quote,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.ratingValue,
        bestRating: CLIENT_RATING.bestRating,
        worstRating: CLIENT_RATING.worstRating,
      },
    })),
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: ESA_LETTER_OFFER.priceCurrency,
      price: ESA_LETTER_OFFER.price.toFixed(2),
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: 0,
          currency: ESA_LETTER_OFFER.priceCurrency,
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "US",
          addressRegion: "TX",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 0,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "US",
        returnPolicyCategory: "https://schema.org/MerchantReturnUnlimitedWindow",
        returnFees: "https://schema.org/FreeReturn",
        refundType: "https://schema.org/FullRefund",
        merchantReturnLink: refundPolicyUrl,
      },
    },
  };
}

export function cityServiceSchema(cityName: string, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `ESA letter evaluation  -  ${cityName}, Texas`,
    serviceType: "Emotional support animal letter clinical evaluation",
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": "City",
      name: cityName,
      containedInPlace: { "@type": "State", name: "Texas", containedInPlace: { "@type": "Country", name: "United States" } },
    },
    url: pageUrl,
  };
}
