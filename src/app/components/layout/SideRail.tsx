import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useTheme } from "../../theme";

export interface RailSection {
  id: string;
  label: string;
}

interface Props {
  sections: RailSection[];
}

export function SideRail({ sections }: Props) {
  const { darkMode } = useTheme();
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Top reading-progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-16 left-0 right-0 h-1 origin-left z-40 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400"
      />

      {/* Desktop side rail */}
      <nav
        aria-label="Section navigation"
        className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-1"
      >
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => goTo(s.id)}
              className="group flex items-center gap-3 py-1.5 text-left"
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-8 h-1.5 bg-gradient-to-r from-red-600 to-orange-500"
                    : darkMode
                      ? "w-4 h-1.5 bg-orange-900 group-hover:bg-orange-600"
                      : "w-4 h-1.5 bg-gray-300 group-hover:bg-red-400"
                }`}
              />
              <span
                className={`text-xs whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? darkMode ? "text-orange-300 opacity-100" : "text-red-700 opacity-100"
                    : darkMode
                      ? "text-orange-200/60 opacity-0 group-hover:opacity-100"
                      : "text-gray-500 opacity-0 group-hover:opacity-100"
                }`}
              >
                {s.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile / tablet horizontal chip rail */}
      <nav
        aria-label="Section navigation"
        className={`xl:hidden sticky top-16 z-30 overflow-x-auto backdrop-blur-md border-b ${
          darkMode ? "bg-[#1a0e0a]/90 border-orange-900/40" : "bg-white/90 border-gray-200"
        }`}
      >
        <div className="flex gap-2 px-4 py-2.5 w-max">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <button
                key={s.id}
                onClick={() => goTo(s.id)}
                className={`px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-gradient-to-r from-red-600 to-orange-500 text-white"
                    : darkMode
                      ? "bg-orange-950/60 text-orange-200"
                      : "bg-gray-100 text-gray-600"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
