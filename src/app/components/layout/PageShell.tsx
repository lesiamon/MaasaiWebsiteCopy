import { ReactNode } from "react";
import { SideRail, RailSection } from "./SideRail";
import { PageHead } from "../PageHead";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  headerImage: string;
  headerImagePosition?: string;
  sections: RailSection[];
  children: ReactNode;
}

export function PageShell({ eyebrow, title, description, headerImage, headerImagePosition = "center", sections, children }: Props) {
  return (
    <div>
      <PageHead title={title} description={description} />
      <header className="relative isolate overflow-hidden bg-stone-900 px-4 pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <ImageWithFallback
            src={headerImage}
            alt=""
            loading="eager"
            fetchPriority="high"
            className="block size-full object-cover"
            style={{ objectPosition: headerImagePosition }}
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/60 to-black/75" />
        <div className="mx-auto max-w-5xl text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl sm:text-6xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
            {description}
          </p>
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
