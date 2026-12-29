import { ReactNode } from "react";
import { SideRail } from "./SideRail";
import { PageHead } from "../PageHead";
import { ChapterHero, type ChapterHeroProps } from "./ChapterHero";

interface Props extends ChapterHeroProps {
  children: ReactNode;
}

export function PageShell({ children, ...hero }: Props) {
  return (
    <div>
      <PageHead title={hero.title} description={hero.description} />
      <ChapterHero {...hero} />
      <SideRail sections={hero.sections} />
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
