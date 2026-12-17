import { BLOG_POSTS } from "@/data/blog/posts";
import { LLMS_TXT } from "@/data/llms";

function withBlogPosts(body: string): string {
  const posts = [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const lines = posts
    .map(
      (post) =>
        `- [${post.title}](https://esalettertexas.com/blog/${post.slug}/): ${post.excerpt}`,
    )
    .join("\n");
  const block = `### Posts\n\n${lines}\n\n`;
  return body.replace("## Company and support", `${block}## Company and support`);
}

/** Serves `/llms.txt` for LLM crawlers and citation tools. */
export function GET() {
  return new Response(withBlogPosts(LLMS_TXT), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
