import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LegalSources } from "@/components/sections/LegalSources";
import { BLOG_SOURCES } from "@/data/silos/legal-sources";
import { notFound } from "next/navigation";
import { HudMemoNotice } from "@/components/sections/HudMemoNotice";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import {
  AuthorBox,
  Breadcrumbs,
  CtaBand,
  TableOfContents,
} from "@/components/sections";
import { Container } from "@/components/ui/Container";
import { CONDITIONS_REVIEWER } from "@/data/silos/conditions";
import { BLOG_POSTS } from "@/data/blog/posts";
import type { BlogPostCta, BlogPostSection } from "@/data/blog/types";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  categoryArchiveHref,
  countWords,
  getCategoryName,
  getPostBySlug,
  getRelatedPosts,
  resolveSiloLink,
  toBlogCard,
} from "@/lib/blog";
import { articleSchema, breadcrumbListSchema, faqPageSchema } from "@/lib/schema";
import { TEXAS_SURVEY_URL } from "@/lib/survey-handoff";
import { absoluteUrl, buildBlogPostMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

function RichParagraph({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <p>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return part;
        const [, label, href] = match;
        if (href.startsWith("http")) {
          return (
            <a key={index} href={href}>
              {label}
            </a>
          );
        }
        return (
          <Link key={index} href={href}>
            {label}
          </Link>
        );
      })}
    </p>
  );
}

function BlogTable({
  table,
}: {
  table: { columns: string[]; rows: string[][] };
}) {
  return (
    <div className="not-prose my-6 overflow-x-auto">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <thead>
          <tr>
            {table.columns.map((column) => (
              <th key={column} className="border border-neutral-200 bg-brand-50 px-3 py-2 font-semibold text-neutral-900">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, cellIndex) => (
                <td key={`${cell}-${cellIndex}`} className="border border-neutral-200 px-3 py-2 align-top text-neutral-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BlogSection({
  section,
  cta,
  ctaHref,
}: {
  section: BlogPostSection;
  cta?: BlogPostCta;
  ctaHref: string;
}) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <h2>{section.title}</h2>
      {section.paragraphs.map((p, i) => (
        <RichParagraph key={i} text={p} />
      ))}
      {section.image && (
        <Image
          src={section.image.src}
          alt={section.image.alt}
          width={section.image.width}
          height={section.image.height}
          quality={95}
          sizes="(max-width: 1280px) 92vw, 1120px"
          className="not-prose my-6 h-auto w-full rounded-card shadow-card"
        />
      )}
      {section.table && <BlogTable table={section.table} />}
      {section.subsections?.map((sub) =>
        sub.variant === "callout" ? (
          <div
            key={sub.id}
            id={sub.id}
            className="not-prose my-6 scroll-mt-24 rounded-card border border-brand-200 border-l-4 border-l-brand-600 bg-brand-50/70 p-5 sm:p-6"
          >
            <h3 className="font-display text-lg font-bold text-neutral-900 sm:text-xl">
              {sub.title}
            </h3>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base [&_a]:font-semibold [&_a]:text-brand-700 [&_a]:underline">
              {sub.paragraphs.map((p, i) => (
                <RichParagraph key={i} text={p} />
              ))}
            </div>
          </div>
        ) : (
          <div key={sub.id} id={sub.id} className="scroll-mt-24">
            <h3>{sub.title}</h3>
            {sub.paragraphs.map((p, i) => (
              <RichParagraph key={i} text={p} />
            ))}
          </div>
        ),
      )}
      {section.showCta && cta && (
        <div className="not-prose my-8">
          <CtaBand title={cta.title} subhead={cta.subhead} ctaLabel={cta.label} ctaHref={ctaHref} />
        </div>
      )}
    </section>
  );
}

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildBlogPostMetadata(post);
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const silo = resolveSiloLink(post);
  const related = getRelatedPosts(post, 2);
  const words = countWords(post);
  const showToc =
    words > 1000 || post.sections.some((section) => section.table || section.subsections?.length);
  const mainSections = post.sections.filter((section) => !section.afterFaqs);
  const closingSections = post.sections.filter((section) => section.afterFaqs);
  const faqTitle = post.faqTitle ?? "Frequently asked questions";
  const toc = [
    ...mainSections.map((s) => ({ id: s.id, label: s.title })),
    ...(post.faqs?.length
      ? [{ id: "frequently-asked-questions", label: faqTitle }]
      : []),
    ...closingSections.map((s) => ({ id: s.id, label: s.title })),
  ];

  const pageUrl = absoluteUrl(`/blog/${post.slug}/`);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog/" },
    {
      label: getCategoryName(post.categorySlug),
      href: categoryArchiveHref(post.categorySlug),
    },
    { label: post.title },
  ];
  const assessmentHref = post.assessmentHref ?? TEXAS_SURVEY_URL;

  return (
    <>
      <JsonLd data={articleSchema(post, pageUrl)} />
      <JsonLd data={breadcrumbListSchema(crumbs, `/blog/${post.slug}/`)} />
      {post.faqs && post.faqs.length > 0 && <JsonLd data={faqPageSchema(post.faqs)} />}
      <Breadcrumbs items={crumbs} />

      <article className="section-py bg-white">
        <Container className="max-w-3xl">
          <header>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              {getCategoryName(post.categorySlug)}
            </p>
            <h1 className="mt-2 text-h1 text-neutral-900">{post.title}</h1>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500">
              <time dateTime={post.publishedAt}>Published {post.publishedDisplay}</time>
              {post.updatedDisplay && <span>Updated {post.updatedDisplay}</span>}
            </div>
          </header>

          {post.image && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-card shadow-card">
              <Image
                src={post.image}
                alt={post.imageAlt ?? post.title}
                fill
                quality={95}
                className="object-cover object-[center_20%]"
                sizes="(max-width: 1280px) 92vw, 1120px"
                priority
              />
            </div>
          )}

          {post.clinicianReviewed !== false && (
            <div className="mt-8 not-prose">
              <AuthorBox {...CONDITIONS_REVIEWER} />
            </div>
          )}

          {showToc && (
            <div className="mt-10">
              <TableOfContents items={toc} />
            </div>
          )}

          {post.hudMemoNotice && (
            <div className="not-prose mt-10">
              <HudMemoNotice />
            </div>
          )}

          <div className="prose prose-neutral mt-10 max-w-none">
            {mainSections.map((section) => (
              <BlogSection key={section.id} section={section} cta={post.cta} ctaHref={assessmentHref} />
            ))}
            {post.faqs && post.faqs.length > 0 && (
              <section id="frequently-asked-questions" className="scroll-mt-24">
                <h2>{faqTitle}</h2>
                {post.faqs.map((item) => (
                  <div key={item.question}>
                    <h3>{item.question}</h3>
                    <p>{item.answer}</p>
                  </div>
                ))}
              </section>
            )}
            {closingSections.map((section) => (
              <BlogSection key={section.id} section={section} cta={post.cta} ctaHref={assessmentHref} />
            ))}
          </div>

          {BLOG_SOURCES[post.slug] && (
            <div className="not-prose mt-10">
              <LegalSources sources={BLOG_SOURCES[post.slug]} />
            </div>
          )}

          <div className="not-prose mt-10">
            <CtaBand
              title={post.cta?.title ?? "See If You Qualify for an ESA Letter"}
              subhead={
                post.cta?.subhead ??
                "A letter is issued only if the clinician finds it appropriate. No outcome is guaranteed."
              }
              ctaLabel={post.cta?.label ?? "Start a confidential assessment"}
              ctaHref={assessmentHref}
            />
          </div>

          <div className="mt-8 rounded-card border border-brand-200 bg-brand-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
              Read the full guide
            </p>
            <Link
              href={silo.href}
              className="mt-2 inline-flex items-center gap-1.5 font-bold text-brand-800 hover:text-brand-900"
            >
              {silo.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-h2 text-neutral-900">Related posts</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {related.map((r) => (
                  <BlogPostCard key={r.slug} post={toBlogCard(r)} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </article>

      <CtaBand
        id="final-cta"
        title={post.assessmentHref ? "Start a confidential assessment" : "Get Your ESA Letter in as Little as 24 Hours"}
        subhead={
          post.assessmentHref
            ? "A letter is issued only if the clinician finds it appropriate. No outcome is guaranteed."
            : "Licensed Texas therapists. HIPAA compliant. Moneyback guarantee."
        }
        ctaLabel={post.assessmentHref ? "Start a confidential assessment" : "Apply Now"}
        ctaHref={assessmentHref}
        showSteps={!post.assessmentHref}
      />
    </>
  );
}
