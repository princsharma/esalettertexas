"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { BlogPost } from "@/components/sections/BlogGrid";
import { BlogPostCard } from "@/components/blog/BlogPostCard";

function scrollStep(scroller: HTMLElement) {
  const card = scroller.querySelector<HTMLElement>("[data-blog-card]");
  const styles = getComputedStyle(scroller);
  const gap = Number.parseFloat(styles.columnGap || styles.gap) || 24;
  return (card?.offsetWidth ?? 300) + gap;
}

export function BlogPostScroller({ posts }: { posts: BlogPost[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(posts.length > 1);

  const updateEnds = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(max > 4 && el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateEnds();
    el.addEventListener("scroll", updateEnds, { passive: true });
    const observer = new ResizeObserver(updateEnds);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", updateEnds);
      observer.disconnect();
    };
  }, [updateEnds, posts.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * scrollStep(el),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const arrowClass =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-brand-400 bg-white text-brand-600 shadow-card transition-colors duration-200 hover:bg-brand-600 hover:text-white disabled:cursor-default disabled:border-neutral-200 disabled:text-neutral-300 disabled:shadow-none disabled:hover:bg-white";

  return (
    <div className="relative mt-10">
      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        disabled={!canPrev}
        aria-label="Scroll to earlier posts"
        className={`${arrowClass} left-0`}
      >
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => scrollByCard(1)}
        disabled={!canNext}
        aria-label="Scroll to later posts"
        className={`${arrowClass} right-0`}
      >
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <div
        ref={scrollerRef}
        tabIndex={0}
        aria-label="Recent posts"
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-px-14 px-14 pb-3 motion-safe:scroll-smooth [scrollbar-color:var(--color-brand-300)_transparent] [scrollbar-width:thin]"
      >
        {posts.map((post) => (
          <div
            key={post.href}
            data-blog-card
            className="w-[min(85vw,320px)] shrink-0 snap-start sm:w-[300px] lg:w-[calc((100%-4.5rem)/3.15)]"
          >
            <BlogPostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
}
