"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HEADER_CTA_HREF, HEADER_CTA_LABEL } from "@/data/nav";

/** Mobile-first sticky CTA - hidden on large screens and on the conversion route. */
export function MobileStickyCta() {
  const pathname = usePathname();
  if (pathname === "/apply-now" || pathname === "/apply-now/") return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 border-t-2 border-brand-600 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(14,92,86,0.14)] backdrop-blur-md md:hidden"
      aria-hidden={false}
    >
      <Link
        href={HEADER_CTA_HREF}
        className="btn btn-primary btn-has-icon pointer-events-auto w-full"
      >
        <span aria-hidden="true" className="btn-paw-bg btn-paw-bg--icon" />
        <span className="btn-paw-content">
          <span>{HEADER_CTA_LABEL}</span>
          <span aria-hidden="true" className="btn-paw-icon-slot">
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </span>
      </Link>
    </div>
  );
}
