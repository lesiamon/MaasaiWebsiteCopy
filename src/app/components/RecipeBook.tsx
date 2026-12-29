import { ArrowLeft, ArrowRight, ChefHat, Flame, Milk } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import milkPhoto from "../../assets/food-traditions/cultured-milk.avif";
import meatPhoto from "../../assets/food-traditions/roasted-goat.avif";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const pages = [
  {
    topic: "Milk",
    title: "Cultured milk",
    icon: Milk,
    photo: milkPhoto,
    alt: "A woman in a red wrap milking a cow into a gourd",
    introduction: "Milk from cattle is central to traditional Maasai foodways. Fresh and soured milk are both part of that tradition, and preparations vary by community.",
  },
  {
    topic: "Meat",
    title: "Fire-roasted goat",
    icon: Flame,
    photo: meatPhoto,
    alt: "A man tending an outdoor fire beside meat set up for roasting",
    introduction: "Roasting meat over a fire is one way to prepare it for sharing. In Maasai communities, meat is often associated with gatherings and special occasions.",
  },
];

export function RecipeBook() {
  const [pageIndex, setPageIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const page = pages[pageIndex];
  const TopicIcon = page.icon;

  return (
    <section id="recipes" aria-labelledby="recipes-heading" className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <ChefHat aria-hidden="true" className="mx-auto mb-4 size-12 text-red-800" />
          <h2 id="recipes-heading" className="mb-4 text-4xl text-gray-900 md:text-5xl">Maasai Food Traditions</h2>
          <p className="text-lg text-gray-700">Two staples of Maasai food traditions: milk and meat.</p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
          <div className="overflow-hidden bg-amber-50/60 [perspective:1200px]">
            <motion.article
              key={page.topic}
              id="food-book-page"
              aria-labelledby="food-page-heading"
              initial={reduceMotion ? false : { rotateY: pageIndex === 0 ? 20 : -20, opacity: 0.65 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}
              style={{ transformOrigin: pageIndex === 0 ? "right center" : "left center" }}
              className="grid items-center gap-6 border-l-4 border-red-800 bg-[#fffbf0] p-5 text-stone-900 sm:grid-cols-2 sm:gap-8 sm:p-8"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-800">
                  <TopicIcon aria-hidden="true" className="size-4" />
                  {page.topic}
                </span>
                <h3 id="food-page-heading" className="mb-4 mt-3 font-serif text-3xl text-red-900 sm:text-5xl">{page.title}</h3>
                <p className="max-w-prose text-stone-700">{page.introduction}</p>
              </div>
              <ImageWithFallback
                src={page.photo}
                alt={page.alt}
                className="block aspect-[3/2] w-full rounded-xl border border-stone-200 bg-amber-50 object-contain"
              />
            </motion.article>
          </div>

          <nav aria-label="Food tradition pages" className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-t border-stone-200 px-3 py-4 sm:px-6">
            {[
              { label: "Previous", step: -1, Icon: ArrowLeft, position: "col-start-1" },
              { label: "Next", step: 1, Icon: ArrowRight, position: "col-start-3" },
            ].map(({ label, step, Icon, position }) => {
              const target = pageIndex + step;
              const unavailable = target < 0 || target >= pages.length;
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={`${label} page`}
                  aria-controls="food-book-page"
                  aria-disabled={unavailable}
                  onClick={() => { if (!unavailable) setPageIndex(target); }}
                  className={`${position} row-start-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-red-800 bg-red-800 px-2.5 text-sm font-medium text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 aria-disabled:cursor-default aria-disabled:border-stone-200 aria-disabled:bg-stone-100 aria-disabled:text-stone-600 sm:px-4`}
                >
                  {step < 0 && <Icon aria-hidden="true" className="size-4" />}
                  {label}
                  {step > 0 && <Icon aria-hidden="true" className="size-4" />}
                </button>
              );
            })}
            <p aria-live="polite" aria-atomic="true" className="col-start-2 row-start-1 text-center text-sm font-medium text-stone-700">
              Page {pageIndex + 1} of {pages.length}
              <span className="sr-only">: {page.title}</span>
            </p>
          </nav>
        </div>
      </div>
    </section>
  );
}
