import type { LegalSource } from "@/data/silos/legal-sources";

/** Links to the statutes and official documents a legal page relies on. */
export function LegalSources({ sources }: { sources: LegalSource[] }) {
  return (
    <div className="rounded-card border border-neutral-200 bg-white px-5 py-4 text-sm leading-relaxed">
      <p className="font-semibold text-neutral-900">Official sources</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {sources.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              className="font-semibold text-brand-700 underline hover:text-brand-800"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
