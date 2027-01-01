import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowUpRight, BookOpen, Calendar, Compass, Gem, Images, Languages, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useTheme } from "../theme";

import villageroundboma from "../../imports/villageroundboma.jpg";
import beadwork from "../../imports/beadwork.webp";
import twomenjumping from "../../imports/twomenjumping.jpg";
import ladyjeican from "../../imports/ladyjeican.jpg";
import villagesunset from "../../imports/villagesunset.jpg";
import warrior from "../../imports/warrior.jpg";

interface Tile {
  to: string;
  title: string;
  blurb: string;
  image?: string;
  icon: typeof Compass;
  span: string;
}

const tiles: Tile[] = [
  {
    to: "/culture",
    title: "Culture & History",
    blurb: "Origins, age-sets, cattle, and the rhythms of daily life.",
    image: ladyjeican,
    icon: Sparkles,
    span: "md:col-span-2 md:row-span-2",
  },
  {
    to: "/experience",
    title: "Village Tour",
    blurb: "Step inside an enkang, boma by boma.",
    image: villageroundboma,
    icon: Compass,
    span: "md:col-span-2",
  },
  {
    to: "/shop",
    title: "Beadwork Shop",
    blurb: "Handmade collars, cuffs and bracelets.",
    image: beadwork,
    icon: Gem,
    span: "md:col-span-1 md:row-span-2",
  },
  {
    to: "/learn",
    title: "Speak Maa",
    blurb: "Words, phrases and pronunciation.",
    icon: Languages,
    span: "md:col-span-1",
  },
  {
    to: "/gallery",
    title: "Gallery",
    blurb: "Twenty portraits of a living culture.",
    image: twomenjumping,
    icon: Images,
    span: "md:col-span-2",
  },
  {
    to: "/community",
    title: "Cultural Calendar",
    blurb: "Ceremonies and festivals through the year.",
    icon: Calendar,
    span: "md:col-span-1",
  },
  {
    to: "/shop#books",
    title: "Book Shop",
    blurb: "Read deeper into Maasai life.",
    icon: BookOpen,
    span: "md:col-span-1",
  },
  {
    to: "/visit",
    title: "Plan Your Visit",
    blurb: "When to come, where to stay, how to travel respectfully.",
    image: villagesunset,
    icon: Compass,
    span: "md:col-span-2",
  },
  {
    to: "/experience#games",
    title: "Games & Sports",
    blurb: "Six traditional contests of skill.",
    image: warrior,
    icon: Sparkles,
    span: "md:col-span-2",
  },
];

export function BentoHub() {
  const { darkMode } = useTheme();

  return (
    <section
      id="explore"
      className={`py-20 px-4 scroll-mt-20 ${
        darkMode
          ? "bg-[#1a0e0a]"
          : "bg-gradient-to-br from-orange-50 via-amber-50 to-red-50"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className={`uppercase tracking-[0.3em] text-xs ${darkMode ? "text-orange-400" : "text-red-600"}`}>
            Explore
          </p>
          <h2 className={`mt-3 ${darkMode ? "text-orange-50" : "text-gray-900"}`}>
            Where would you like to begin?
          </h2>
          <p className={`mt-3 max-w-2xl mx-auto ${darkMode ? "text-orange-200/70" : "text-gray-600"}`}>
            Every tile opens a full chapter of Maasai life — pick one and wander.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">
          {tiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <motion.div
                key={tile.to + tile.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-3xl bg-[#3f221a] ${tile.span}`}
              >
                <Link to={tile.to} className="absolute inset-0 flex flex-col justify-end p-4 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
                  {tile.image && (
                    <ImageWithFallback
                      src={tile.image}
                      alt=""
                      className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110"
                    />
                  )}

                  <span className="relative mb-auto grid size-10 shrink-0 place-items-center rounded-xl bg-[#261b17] text-white">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>

                  <div className={`relative ${tile.image ? "rounded-xl bg-black/75 px-3 py-2" : ""}`}>
                    <div className="flex items-center gap-1.5">
                      <span>{tile.title}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </div>
                    <p className="mt-1 text-sm text-white">{tile.blurb}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
