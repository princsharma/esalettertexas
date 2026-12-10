import type { ReactNode } from "react";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { resolveViewAllHref } from "@/lib/blog";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export type BlogPost = {
  title: string;
  excerpt: string;
  href: string;
  category: string;
  categorySlug?: string;
  date: string;
  image?: string;
};

/** Latest from the Blog inside Hulio Care Mint (#EFFAE8) surface. */
export function BlogGrid({
  posts,
  title,
  subhead,
  viewAllHref,
}: {
  posts: BlogPost[];
  title?: ReactNode;
  subhead?: string;
  viewAllHref?: string;
}) {
  const archiveHref = viewAllHref ?? resolveViewAllHref(posts);
  const resolvedTitle =
    title ?? (
      <>
        Latest From the <span className="text-brand-600">Blog</span>
      </>
    );

  return (
    <div id="blog" className="scroll-mt-24">
      <section className="relative overflow-hidden bg-brand-50 section-py">
        <Container className="relative">
          <Reveal>
            <div className="flex flex-col items-center gap-4 text-center">
              <SectionHeading eyebrow="Blog" title={resolvedTitle} subhead={subhead} align="center" />
              <Button href={archiveHref} size="md" variant="tertiary">
                <span>View all posts</span>
                <svg
                  className="btn-spin-icon h-3.5 w-3.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </Button>
            </div>
          </Reveal>

          <div
            className={
              posts.length === 4
                ? "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                : "card-grid mt-10"
            }
          >
            {posts.map((post) => (
              <BlogPostCard key={post.href} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
