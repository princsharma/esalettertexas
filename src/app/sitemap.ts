import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog/posts";
import type { BlogPostRecord } from "@/data/blog/types";
import {
  SITEMAP_XML_LASTMOD,
  SITEMAP_XML_LASTMOD_OVERRIDES,
  SITEMAP_XML_PATHS,
} from "@/data/sitemap-xml-urls";
import { getSitemapRowMeta } from "@/lib/sitemap-meta";
import { absoluteUrl } from "@/lib/seo";

/** Latest known change to a post: explicit modified date, then "Updated" date, then publish date. */
function postLastModified(post: BlogPostRecord): Date {
  if (post.seo?.dateModified) return new Date(post.seo.dateModified);
  if (post.updatedDisplay) return new Date(`${post.updatedDisplay} UTC`);
  return new Date(post.publishedAt);
}

/** `/sitemap.xml` — approved indexable URLs only. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${SITEMAP_XML_LASTMOD}T00:00:00.000Z`);

  const posts = BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}/`,
    lastModified: postLastModified(post),
  }));
  const newestPost = new Date(Math.max(...posts.map((post) => post.lastModified.getTime())));

  const entries = [
    ...SITEMAP_XML_PATHS.map((path) => ({
      path,
      lastModified: path === "/blog/"
          ? newestPost
          : SITEMAP_XML_LASTMOD_OVERRIDES[path]
            ? new Date(SITEMAP_XML_LASTMOD_OVERRIDES[path])
            : lastModified,
    })),
    ...posts,
  ];

  return entries.map((entry) => {
    const { changeFrequency, priority } = getSitemapRowMeta(entry.path);
    return {
      url: absoluteUrl(entry.path),
      lastModified: entry.lastModified,
      changeFrequency,
      priority,
    };
  });
}
