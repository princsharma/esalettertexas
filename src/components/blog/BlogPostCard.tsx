import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/components/sections/BlogGrid";

export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={post.href}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-brand-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-600 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] flex-none overflow-hidden bg-brand-800">
        {post.image ? (
          <>
            <Image
              src={post.image}
              alt={post.title}
              fill
              quality={95}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
          </>
        ) : (
          <div className="flex h-full items-center justify-center">
            <svg
              className="relative h-9 w-9 text-white/90 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm3 2a1 1 0 000 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h3a1 1 0 100-2H7z" />
            </svg>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-brand-900/75 px-3 py-1 font-ui text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-accent-500">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="content-card-title line-clamp-4 !text-lg !leading-snug text-neutral-900 transition-colors group-hover:text-brand-600">
          {post.title}
        </h3>
        <p className="content-card-body mt-2 line-clamp-3 !text-base !leading-relaxed">{post.excerpt}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-brand-100 pt-3.5">
            <time className="text-xs font-medium text-neutral-400">{post.date}</time>
            <span className="flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 font-ui text-xs font-semibold text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
              Read
              <svg
                className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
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
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
