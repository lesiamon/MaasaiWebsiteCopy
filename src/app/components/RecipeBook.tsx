import { ArrowLeft, ArrowRight, ChefHat, Flame, Milk } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const recipes = [
  {
    topic: "Milk",
    title: "Cultured milk",
    icon: Milk,
    introduction: "Milk from cattle is central to traditional Maasai foodways. Fresh and soured milk are both part of that tradition, and preparations vary by community.",
    ingredients: ["2 cups plain cultured buttermilk made from pasteurized milk"],
    steps: [
      "Keep the cultured milk refrigerated until you’re ready to serve.",
      "Stir until smooth, then pour into two cups. Serve chilled.",
    ],
    note: "This simple serving uses store-bought cultured milk as an alternative to home fermentation.",
  },
  {
    topic: "Meat",
    title: "Fire-roasted goat",
    icon: Flame,
    introduction: "Roasting meat over a fire is one way to prepare it for sharing. In Maasai communities, meat is often associated with gatherings and special occasions.",
    ingredients: ["500 g bone-in goat chops", "½ teaspoon salt"],
    steps: [
      "Pat the chops dry and season both sides with salt.",
      "Grill over medium heat, turning as needed, until the thickest part reaches 63°C (145°F). Keep the thermometer away from the bone.",
      "Rest the chops for at least 3 minutes before serving.",
    ],
    note: "A home grill works for this version. Cooking time depends on the thickness of the chops.",
  },
];

export function RecipeBook() {
  const [pageIndex, setPageIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const recipe = recipes[pageIndex];
  const RecipeIcon = recipe.icon;

  return (
    <section id="recipes" aria-labelledby="recipes-heading" className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <ChefHat aria-hidden="true" className="mx-auto mb-4 size-12 text-red-800" />
          <h2 id="recipes-heading" className="mb-4 text-4xl text-gray-900 md:text-5xl">Traditional Recipes</h2>
          <p className="text-lg text-gray-700">Two staples of Maasai food traditions: milk and meat.</p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
          <div className="overflow-hidden bg-amber-50/60 [perspective:1200px]">
            <motion.article
              key={recipe.topic}
              id="recipe-book-page"
              aria-labelledby="recipe-page-heading"
              initial={reduceMotion ? false : { rotateY: pageIndex === 0 ? 20 : -20, opacity: 0.65 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}
              style={{ transformOrigin: pageIndex === 0 ? "right center" : "left center" }}
              className="border-l-4 border-red-800 bg-[#fffbf0] p-5 text-stone-900 sm:p-8"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-800">{recipe.topic}</span>
                  <h3 id="recipe-page-heading" className="mt-3 font-serif text-3xl text-red-900 sm:text-5xl">{recipe.title}</h3>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-red-100 text-red-800 sm:size-14">
                  <RecipeIcon aria-hidden="true" className="size-6" />
                </span>
              </div>
              <p className="max-w-prose text-stone-700">{recipe.introduction}</p>

              <div className="my-6 grid gap-6 border-y border-amber-900/20 py-6 sm:grid-cols-3">
                <div>
                  <h4 className="mb-2 font-semibold text-red-900">Ingredients</h4>
                  <ul className="list-disc space-y-2 pl-5 text-stone-800">
                    {recipe.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
                  </ul>
                </div>
                <div className="sm:col-span-2">
                  <h4 className="mb-2 font-semibold text-red-900">Preparation</h4>
                  <ol className="list-decimal space-y-2 pl-5 text-stone-800">
                    {recipe.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </div>
              </div>
              <p className="rounded-lg bg-amber-100 px-4 py-3 text-sm text-stone-800">
                <strong>At home:</strong> {recipe.note}
              </p>
            </motion.article>
          </div>

          <nav aria-label="Recipe pages" className="grid grid-cols-[auto_1fr_auto] items-center gap-2 border-t border-stone-200 px-3 py-4 sm:px-6">
            {[
              { label: "Previous", step: -1, Icon: ArrowLeft, position: "col-start-1" },
              { label: "Next", step: 1, Icon: ArrowRight, position: "col-start-3" },
            ].map(({ label, step, Icon, position }) => {
              const target = pageIndex + step;
              const unavailable = target < 0 || target >= recipes.length;
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={`${label} recipe`}
                  aria-controls="recipe-book-page"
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
              Page {pageIndex + 1} of {recipes.length}
              <span className="sr-only">: {recipe.title}</span>
            </p>
          </nav>
        </div>
      </div>
    </section>
  );
}
