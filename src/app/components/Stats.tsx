import { BookOpen, HeartHandshake, MapPin, Users } from "lucide-react";
import { useInView } from "motion/react";
import { useRef } from "react";
import impactLandscape from "../../assets/impact/savanna.avif";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const themes = [
  { label: "Maasai people", value: "1,000,000+", shortValue: "1M+", detail: "The people whose voices and stories shape this site.", color: "#f6cf72", icon: Users, x: 175, y: 65 },
  { label: "years of heritage", value: "500+", shortValue: "500+", detail: "Language, stories, music, and traditions passed down through generations.", color: "#f4a79b", icon: BookOpen, x: 175, y: 175 },
  { label: "communities", value: "50+", shortValue: "50+", detail: "Local knowledge, livelihoods, and cultural preservation.", color: "#a6cda9", icon: HeartHandshake, x: 65, y: 175 },
  { label: "visitors annually", value: "10,000+", shortValue: "10K+", detail: "Opportunities to learn and engage with Maasai culture respectfully.", color: "#d6bbeb", icon: MapPin, x: 65, y: 65 },
];
const sliceStaggerMs = 240;

export function Stats() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.35 });

  return (
    <section aria-labelledby="impact-heading" className="relative isolate overflow-hidden bg-[#211a1d] px-4 py-16 text-white sm:py-20">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <ImageWithFallback src={impactLandscape} alt="" className="block size-full object-cover object-center" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#211a1d]/70" />
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 text-center">
          <h2 id="impact-heading" className="mb-3 font-serif text-4xl sm:text-5xl">Our Impact</h2>
          <p className="text-base text-white sm:text-lg">Celebrating Maasai people, their heritage, and the communities keeping it alive.</p>
        </header>
        <figure className="mx-auto grid max-w-4xl items-center gap-6 rounded-2xl border border-white/30 bg-[#211a1d]/85 p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:p-8">
          <div ref={chartRef} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-64">
            <svg viewBox="0 0 240 240" className="size-full">
              {themes.map(({ label, color }, index) => (
                <circle
                  key={label}
                  cx="120"
                  cy="120"
                  r="78"
                  pathLength="100"
                  fill="none"
                  stroke={color}
                  strokeWidth="39"
                  strokeDasharray={chartInView ? "24 76" : "0 100"}
                  transform={`rotate(${index * 90 - 88.2} 120 120)`}
                  className="motion-safe:transition-[stroke-dasharray] motion-safe:duration-[650ms] motion-safe:ease-out motion-reduce:[stroke-dasharray:24_76]"
                  style={{ transitionDelay: `${index * sliceStaggerMs}ms` }}
                />
              ))}
              {themes.map(({ label, shortValue, x, y }, index) => (
                <text
                  key={label}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#211a1d"
                  className={`text-[15px] font-semibold tabular-nums motion-safe:transition-opacity motion-safe:duration-200 ${chartInView ? "" : "motion-safe:opacity-0"}`}
                  style={{ transitionDelay: `${index * sliceStaggerMs + 540}ms` }}
                >
                  {shortValue}
                </text>
              ))}
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <span className="text-sm font-semibold uppercase tracking-widest text-white">Impact</span>
            </div>
          </div>
          <figcaption>
            <ul className="grid gap-3">
              {themes.map(({ label, value, detail, color, icon: Icon }) => (
                <li key={label} className="flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg text-[#211a1d]" style={{ backgroundColor: color }}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold"><span className="tabular-nums">{value}</span> {label}</p>
                    <p className="text-sm text-stone-200">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-white/30 pt-3 text-sm text-stone-200">The figures measure different things, so slice sizes don’t represent proportions.</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
