import { PAGE_HERO } from "@/data/page-heroes";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { BlogCategoryNav } from "@/components/blog/BlogCategoryNav";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { Breadcrumbs, CtaBand, Hero } from "@/components/sections";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllCategories, getFeaturedPost, getHubPosts, postHref } from "@/lib/blog";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";

export const metadata = pageMetadata("/blog/");

export default async function BlogHubPage() {
  const posts = getHubPosts();
  const featured = getFeaturedPost();
  const categories = getAllCategories();

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      <Hero
        variant="compact"
        eyebrow="Blog"
        title="ESA Letter Texas Blog"
        subhead="Qualifying conditions, Texas housing rights, city guides, and practical tips from licensed clinicians—not registry hype."
        ctaLabel="Apply Now"
        ctaHref={TEXAS_SURVEY_URL}
        secondaryCtaLabel="How it works"
        secondaryCtaHref="/how-it-works/"
        backgroundImage={PAGE_HERO.blog}
      />

      <section className="section-py bg-white">
        <Container>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-600">Featured</p>
          <div className="mt-4 grid gap-8 overflow-hidden rounded-card border border-neutral-200 bg-white shadow-card lg:grid-cols-2">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[280px]">
              {featured.image && (
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  quality={95}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              )}
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <time className="text-sm text-neutral-500">{featured.publishedDisplay}</time>
              <h2 className="text-h2 mt-2 text-neutral-900">{featured.title}</h2>
              <p className="mt-3 text-neutral-600">{featured.excerpt}</p>
              <Link
                href={postHref(featured.slug)}
                className="mt-6 inline-flex w-fit items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800"
              >
                Read featured post
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-py bg-brand-50">
        <Container>
          <SectionHeading
            eyebrow="Browse"
            title="Categories"
            subhead="Browse posts on housing rights, qualifying conditions, Texas cities, and daily life with an ESA."
            align="center"
          />
          <div className="mt-10">
            <BlogCategoryNav categories={categories} />
          </div>
        </Container>
      </section>

      <section className="section-py bg-white">
        <Container>
          <SectionHeading title="Recent posts" subhead="Newest articles across all categories." align="center" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogPostCard key={post.href} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready for a Texas ESA Letter?"
        subhead="Confidential assessment with a licensed therapist. Most clients start in minutes."
        ctaLabel="Apply Now"
        ctaHref={TEXAS_SURVEY_URL}
        showSteps
      />
    </>
  );
}
