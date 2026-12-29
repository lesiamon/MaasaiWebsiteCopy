import { ArrowDown, ArrowUpRight, Compass, Images, MapPin } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import type { RailSection } from "./SideRail";

export interface ChapterHeroProps {
  layout: "culture" | "experience" | "learn" | "community" | "gallery" | "shop" | "visit";
  eyebrow: string;
  title: string;
  description: string;
  headerImage: string;
  headerImagePosition?: string;
  headerCompanions: [string, string];
  sections: RailSection[];
}

function Photo({ src, position = "center", className, featured = false, floating = false }: {
  src: string; position?: string; className: string; featured?: boolean; floating?: boolean;
}) {
  return (
    <div className={`${floating ? "absolute" : "relative"} isolate overflow-hidden bg-stone-300 ${className}`}>
      <ImageWithFallback key={src} src={src} alt="" loading="eager" fetchPriority={featured ? "high" : "auto"}
        style={{ objectPosition: position }} className="absolute inset-0 size-full object-cover" />
    </div>
  );
}

function Intro({ eyebrow, title, description, className = "", titleClass = "" }: Pick<ChapterHeroProps, "eyebrow" | "title" | "description"> & {
  className?: string; titleClass?: string;
}) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold uppercase tracking-[0.22em]">{eyebrow}</p>
      <h1 className={`mt-3 text-[clamp(2.375rem,9vw,3rem)] leading-[0.98] tracking-tight sm:text-6xl ${titleClass || "lg:text-7xl"}`}>{title}</h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">{description}</p>
    </div>
  );
}

function Jump({ section, className = "" }: { section?: RailSection; className?: string }) {
  if (!section) return null;
  return (
    <a href={`#${section.id}`} className={`inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}>
      {section.label}
      <ArrowDown aria-hidden="true" className="size-4 shrink-0" />
    </a>
  );
}

const lightButton = "rounded-full bg-amber-100 text-stone-950 hover:bg-white";
const darkButton = "rounded-full bg-stone-900 text-white hover:bg-stone-700 focus-visible:outline-stone-900";

export function ChapterHero({ layout, eyebrow, title, description, headerImage, headerImagePosition, headerCompanions, sections }: ChapterHeroProps) {
  const intro = { eyebrow, title, description };
  const feature = { src: headerImage, position: headerImagePosition, featured: true };
  const [first, second] = headerCompanions;

  switch (layout) {
    case "culture":
      return (
        <header className="bg-[#f4eadd] px-5 pb-12 pt-28 text-[#301c16] sm:px-8 lg:pb-16 lg:pt-32">
          <div className="mx-auto grid max-w-7xl gap-8 border-t-2 border-[#853e26] pt-7 lg:grid-cols-[4fr_6fr] lg:items-center lg:gap-14">
            <div>
              <Intro {...intro} titleClass="font-serif" />
              <Jump section={sections[0]} className={`${darkButton} mt-7`} />
              <p className="mt-8 border-t border-[#a9826e] pt-4 text-sm font-semibold uppercase tracking-widest">Origins · Traditions · Daily life</p>
            </div>
            <div className="grid grid-cols-[3fr_1fr] gap-2 sm:gap-3">
              <Photo {...feature} className="min-h-64 sm:min-h-96" />
              <div className="grid grid-rows-2 gap-2 sm:gap-3">
                <Photo src={first} className="min-h-0" />
                <Photo src={second} className="min-h-0" />
              </div>
            </div>
          </div>
        </header>
      );
    case "experience":
      return (
        <header className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-stone-950 px-5 pb-12 pt-28 text-white sm:px-8 lg:pb-16">
          <Photo {...feature} floating className="inset-0 -z-20" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/65 to-black/10" />
          <div className="mx-auto w-full max-w-7xl border-l-4 border-amber-300 pl-5 sm:pl-8">
            <Intro {...intro} className="max-w-xl" titleClass="lg:text-8xl" />
            <Jump section={sections[0]} className={`${lightButton} mt-7`} />
          </div>
        </header>
      );
    case "learn":
      return (
        <header className="bg-[#ede7da] px-5 pb-12 pt-28 text-[#30291d] sm:px-8 lg:pb-16">
          <div className="mx-auto grid max-w-6xl gap-8 rounded-xl border border-[#aa997b] bg-[#fffaf0] p-5 shadow-lg sm:p-9 md:grid-cols-[3fr_2fr] md:items-stretch md:gap-0">
            <div className="min-w-0 md:border-r md:border-[#aa997b] md:pr-10">
              <Intro {...intro} titleClass="font-serif italic" />
              <nav aria-label="Learning topics" className="mt-6 divide-y divide-[#c3b59e] border-y border-[#c3b59e]">
                {sections.map((section, index) => (
                  <a key={section.id} href={`#${section.id}`} className="flex min-h-11 items-center gap-3 px-2 py-2 text-sm font-semibold hover:bg-amber-100 focus-visible:outline-2 focus-visible:-outline-offset-2">
                    <span aria-hidden="true" className="font-mono text-[#8a491e]">0{index + 1}</span>
                    {section.label}
                    <ArrowUpRight aria-hidden="true" className="ml-auto size-4" />
                  </a>
                ))}
              </nav>
            </div>
            <figure className="self-center md:pl-9">
              <Photo {...feature} className="aspect-[5/4] rounded-sm shadow-md md:aspect-[4/5]" />
              <figcaption className="mt-3 text-center text-sm italic">Language, music & food traditions</figcaption>
            </figure>
          </div>
        </header>
      );
    case "community":
      return (
        <header className="bg-[#52251e] px-5 pb-12 pt-28 text-[#fff3df] sm:px-8 lg:pb-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className="relative mx-auto w-full max-w-sm md:order-2">
              <Photo {...feature} className="mx-auto aspect-square w-4/5 rounded-full border-4 border-[#e8b879]" />
              <Photo src={second} floating className="bottom-1 right-0 aspect-square w-[32%] rounded-full border-4 border-[#52251e]" />
            </div>
            <div>
              <Intro {...intro} titleClass="font-serif" />
              <div className="mt-7 flex flex-wrap gap-3">
                <Jump section={sections[0]} className={lightButton} />
                <Jump section={sections[2]} className="rounded-full border border-amber-200 text-white hover:bg-white/10" />
              </div>
            </div>
          </div>
        </header>
      );
    case "gallery":
      return (
        <header className="bg-[#1d1918] px-5 pb-10 pt-28 text-[#fff7ec] sm:px-8 lg:pb-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-5 border-b border-[#98725a] pb-5">
              <Intro {...intro} titleClass="font-serif" />
              <Jump section={sections[0]} className="border border-[#d2a882] hover:bg-white/10" />
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_1.35fr_1fr]">
              {[
                { src: headerImage, position: headerImagePosition, label: "Portraits", className: "col-span-2 md:col-span-1 md:col-start-2 md:row-start-1", featured: true },
                { src: first, label: "Movement", className: "md:col-start-1 md:row-start-1" },
                { src: second, label: "Landscapes", className: "md:col-start-3 md:row-start-1" },
              ].map(({ label, className, ...image }) => (
                <figure key={label} className={`min-w-0 border border-white/20 bg-[#322723] p-2 ${className}`}>
                  <Photo {...image} className="h-32 sm:h-48 md:h-64" />
                  <figcaption className="flex items-center gap-2 px-1 pt-2 text-sm"><Images aria-hidden="true" className="size-4" />{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </header>
      );
    case "shop":
      return (
        <header className="bg-[#fff2df] px-5 pb-12 pt-28 text-[#421922] sm:px-8">
          <div className="mx-auto grid max-w-7xl items-stretch overflow-hidden rounded-2xl border border-[#ba8565] md:grid-cols-2">
            <Photo {...feature} className="min-h-56 sm:min-h-72 md:min-h-96" />
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
              <div aria-hidden="true" className="mb-6 h-2 w-28 bg-[repeating-linear-gradient(90deg,#9b2842_0_12px,#e8a34e_12px_24px,#234e4b_24px_36px,#fff2df_36px_42px)]" />
              <Intro {...intro} titleClass="font-serif" />
              <nav aria-label="Shop departments" className="mt-7 flex flex-wrap gap-3">
                {sections.map((section) => (
                  <Jump key={section.id} section={section} className="rounded-md bg-[#72273b] text-white hover:bg-[#521d2b] focus-visible:outline-[#72273b]" />
                ))}
              </nav>
            </div>
          </div>
        </header>
      );
    case "visit":
      return (
        <header className="bg-[#22372e] px-5 pb-10 pt-28 text-[#f8f5e7] sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-5 pb-6">
              <Intro {...intro} />
              <span className="flex items-center gap-2 border border-[#b1c3aa] px-3 py-2 text-sm font-semibold"><MapPin aria-hidden="true" className="size-4" /> Maasailand</span>
            </div>
            <Photo {...feature} className="h-48 rounded-t-xl sm:h-64 lg:h-80" />
            <nav aria-label="Trip planning" className="grid overflow-hidden rounded-b-xl bg-[#f8f5e7] text-[#22372e] sm:grid-cols-3">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`} className="flex min-h-12 items-center gap-2 border-b border-[#a6b5a6] px-4 py-3 text-sm font-semibold last:border-b-0 hover:bg-[#dce9dc] focus-visible:outline-2 focus-visible:-outline-offset-4 sm:border-r sm:border-b-0 sm:last:border-r-0">
                  <Compass aria-hidden="true" className="size-4 shrink-0" />
                  {section.label}
                  <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0" />
                </a>
              ))}
            </nav>
          </div>
        </header>
      );
  }
}
