import { ReactNode } from "react";
import { motion } from "motion/react";
import { SideRail, RailSection } from "./SideRail";
import { PageHead } from "../PageHead";

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  gradient: string;
  sections: RailSection[];
  children: ReactNode;
}

export function PageShell({ eyebrow, title, description, gradient, sections, children }: Props) {
  return (
    <div>
      <PageHead title={title} description={description} />
      <header className={`pt-28 pb-16 px-4 bg-gradient-to-br ${gradient} dark:from-background dark:via-secondary dark:to-card`}>
        <div className="max-w-5xl mx-auto text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[0.3em] text-sm dark:text-orange-300"
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-4"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-4 max-w-2xl mx-auto dark:text-orange-100"
          >
            {description}
          </motion.p>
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
