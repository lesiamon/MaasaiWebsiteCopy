import { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { SideRail, RailSection } from "./SideRail";
import { PageHead } from "../PageHead";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  headerImage: string;
  headerImagePosition?: string;
  headerCompanions: [string, string];
  sections: RailSection[];
  children: ReactNode;
}

export function PageShell({ eyebrow, title, description, headerImage, headerImagePosition = "center", headerCompanions, sections, children }: Props) {
  const photos = [
    { src: headerImage, position: headerImagePosition, layout: "col-span-2 lg:col-span-1 lg:row-span-2" },
    { src: headerCompanions[0], position: "center", layout: "lg:[clip-path:polygon(0_0,100%_0,100%_100%,5%_100%)]" },
    { src: headerCompanions[1], position: "center", layout: "lg:[clip-path:polygon(5%_0,100%_0,100%_100%,0_100%)]" },
  ];
  const firstSection = sections[0];

  return (
    <div>
      <PageHead title={title} description={description} />
      <header className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-[#431b15] px-4 pb-16 pt-28">
        <div aria-hidden="true" className="absolute inset-0 -z-20 grid grid-cols-2 grid-rows-[3fr_2fr] lg:grid-cols-[3fr_2fr] lg:grid-rows-2">
          {photos.map(({ src, position, layout }, index) => (
            <div key={src} className={`${layout} relative min-h-0 min-w-0 overflow-hidden`}>
              <ImageWithFallback
                src={src}
                alt=""
                loading="eager"
                fetchPriority={index === 0 ? "high" : "auto"}
                className="absolute inset-0 block size-full object-cover"
                style={{ objectPosition: position }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-black/25 to-black/55" />
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/20 bg-black/60 p-7 text-center text-white shadow-2xl backdrop-blur-md sm:p-10 lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-200">
            {eyebrow}
          </p>
          <h1 className="mt-4 break-words text-4xl sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
            {description}
          </p>
          {firstSection && (
            <a
              href={`#${firstSection.id}`}
              className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-red-800 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
            >
              {firstSection.label}
              <ChevronDown aria-hidden="true" className="size-5 shrink-0" />
            </a>
          )}
        </div>
      </header>

      <SideRail sections={sections} />

      <div className="chapter-content bg-background text-foreground">{children}</div>
    </div>
  );
}

/** Wraps an existing section component so the side rail can target it. */
export function RailAnchor({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-mt-28">
      {children}
    </div>
  );
}
