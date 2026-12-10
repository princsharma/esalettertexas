import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subhead,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  subhead?: string;
  align?: "left" | "center";
  /** "dark" text for light backgrounds (default), "light" text for dark/gradient backgrounds. */
  tone?: "dark" | "light";
}) {
  const isLight = tone === "light";
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      {eyebrow && (
        <p
          className={`mb-4 inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 font-ui text-xs font-semibold tracking-wide shadow-xs ${
            isLight
              ? "border-white/25 bg-white/10 text-white backdrop-blur-sm"
              : "border-brand-600/35 bg-white text-brand-600"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${isLight ? "bg-brand-400" : "bg-brand-600"}`}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-h2 [text-wrap:balance] ${
          isLight ? "text-white" : "text-neutral-900"
        }`}
      >
        {title}
      </h2>
      {subhead && (
        <p
          className={`mt-3 text-body-lg sm:mt-4 ${
            isLight ? "text-brand-100" : "text-neutral-400"
          }`}
        >
          {subhead}
        </p>
      )}
    </div>
  );
}
