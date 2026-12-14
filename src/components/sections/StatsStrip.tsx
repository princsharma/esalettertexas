import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { CountUp, Reveal } from "@/components/ui/MotionPrimitives";
import { CLIENT_RATING } from "@/data/reviews";

type StatIcon = "users" | "star" | "clock" | "tag" | "pin";
type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  icon: StatIcon;
};

const DEFAULT_STATS: Stat[] = [
  { value: CLIENT_RATING.ratingCount, suffix: "+", label: "ESA Evaluations Conducted", icon: "users" },
  { value: CLIENT_RATING.ratingValue, suffix: "/5", decimals: 1, label: "Verified Client Rating", icon: "star" },
  { value: 6, suffix: "+ Yrs", label: "Supporting Texas Renters", icon: "clock" },
  { value: 99, prefix: "$", label: "Flat-Rate, All-Inclusive Pricing", icon: "tag" },
  { value: 254, label: "Texas Counties Served", icon: "pin" },
];

const ICON_PATHS: Record<StatIcon, string> = {
  users: "/icons/Texas Counties Served.webp",
  star: "/icons/Verified Client Rating.webp",
  clock: "/icons/Supporting Texas Renters.webp",
  tag: "/icons/flat-rate-pricing.webp",
  pin: "/icons/Texas Counties Served_1.webp",
};

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  return (
    <Reveal as="li" delay={index * 65} className="h-full">
      <div className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-brand-200 border-b-[3px] border-b-brand-600 bg-white p-5 text-left shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand-600 hover:shadow-card-hover sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 shadow-xs ring-1 ring-brand-700/20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
            <Image
              src={ICON_PATHS[stat.icon]}
              alt={`${stat.label} icon`}
              width={40}
              height={40}
              quality={95}
              sizes="40px"
              className="h-6 w-6 object-contain sm:h-7 sm:w-7"
            />
          </span>
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent-500/70 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125"
          />
        </div>

        <div>
          <div className="text-stat-strip text-brand-600">
            <CountUp
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              decimals={stat.decimals}
            />
          </div>
          <p className="mt-1.5 font-ui text-sm font-semibold leading-snug text-neutral-600">
            {stat.label}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/** PawCare editorial white stat cards with animated CountUp numerals. */
export function StatsStrip({ stats = DEFAULT_STATS }: { stats?: Stat[] }) {
  return (
    <section className="relative bg-background py-12 md:py-16">
      <Container>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
