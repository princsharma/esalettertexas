import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { DEFAULT_TRUST_ITEMS, TRUST_ITEM_ICONS } from "@/data/trust-bar";

const DEFAULT_ICON = (
  <path d="M10 1.5l2.47 5.6 6.03.6-4.55 4.1 1.3 5.9L10 14.9l-5.25 2.8 1.3-5.9-4.55-4.1 6.03-.6L10 1.5z" />
);

const ICON_IMG_CLASS = "h-6 w-6 flex-none object-contain sm:h-7 sm:w-7";

function TrustBarIcon({ item }: { item: string }) {
  const src = TRUST_ITEM_ICONS[item];
  if (src) {
    return (
      <Image
        key={src}
        src={src}
        alt={`${item} icon`}
        width={40}
        height={40}
        className={ICON_IMG_CLASS}
      />
    );
  }
  return (
    <svg className="h-5 w-5 text-brand-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      {DEFAULT_ICON}
    </svg>
  );
}

function TrustBarPill({ item }: { item: string }) {
  return (
    <span className="group flex items-center gap-2.5 whitespace-nowrap rounded-full border border-brand-200 bg-white px-3.5 py-2 font-ui text-sm font-semibold text-brand-800 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-card sm:gap-3 sm:px-4 sm:py-2.5">
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-brand-50 ring-1 ring-brand-200 transition-transform duration-300 group-hover:rotate-12 sm:h-10 sm:w-10">
        <TrustBarIcon item={item} />
      </span>
      <span>{item}</span>
    </span>
  );
}

/** Trust bar: PawCare crisp white/teal pills inside soft Hulio sage-mint band. */
export function TrustBar({ items = DEFAULT_TRUST_ITEMS }: { items?: string[] }) {
  return (
    <div className="relative overflow-hidden border-y border-brand-200/70 bg-neutral-100 py-5 md:py-6">
      <Container className="relative">
        <ul className="flex flex-nowrap items-center justify-start gap-3 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:justify-center sm:gap-4 md:flex-wrap md:overflow-visible md:pb-0 lg:gap-5 [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <li key={item} className="shrink-0">
              <TrustBarPill item={item} />
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
