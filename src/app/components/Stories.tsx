import { motion, useReducedMotion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, ArrowRight, BookOpen, Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Story {
  id: number;
  title: string;
  category: "Legend" | "Personal" | "Creation" | "Wisdom";
  author: string;
  excerpt: string;
  fullStory: string;
  moral: string;
}

export function Stories() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const focusNewStory = useRef(false);

  const stories: Story[] = [
    {
      id: 1,
      title: "How Enkai Gave Cattle to the Maasai",
      category: "Creation",
      author: "Elder Ole Sankale",
      excerpt: "In the beginning, Enkai lived in the sky with all the cattle. One day, he decided to send them down to earth...",
      fullStory: "In the beginning, Enkai (God) lived in the sky with all the cattle in the world. The earth below was empty and barren. Enkai looked down and saw the Maasai people struggling to survive. Moved by compassion, he created a giant fig tree that connected the sky to the earth. Down this tree, he sent all the cattle to the Maasai people. The cattle walked down the bark of the tree, one by one, until all had reached the earth. This is why the Maasai believe that all cattle in the world belong to them, as a sacred gift from Enkai. It is also why we respect the fig tree and never cut it down, for it was the bridge between heaven and earth.",
      moral: "Cattle are a divine gift and sacred responsibility, not mere property."
    },
    {
      id: 2,
      title: "The Lion and the Warrior",
      category: "Legend",
      author: "Mama Nashipai",
      excerpt: "A young warrior named Parsaloi once faced a lion with only his spear and courage...",
      fullStory: "Long ago, a young warrior named Parsaloi was herding cattle when a massive lion appeared. The lion had been terrorizing villages, and many warriors had tried and failed to defeat it. Parsaloi stood his ground, remembering the teachings of his elders: 'A warrior's courage is measured not by the absence of fear, but by acting despite it.' He faced the lion, singing his warrior song. The lion charged, but Parsaloi remained calm, waiting for the perfect moment. With one precise thrust of his spear, he defended his people. The elders declared that true strength comes from patience, preparation, and respect for your opponent.",
      moral: "True courage is acting with wisdom despite fear, not the absence of fear itself."
    },
    {
      id: 3,
      title: "My First Day as a Herder",
      category: "Personal",
      author: "Joseph Ole Simel",
      excerpt: "I was only six years old when my father first trusted me to watch the cattle alone...",
      fullStory: "I was only six years old when my father first trusted me to watch the cattle alone. I felt so proud wearing my red shuka and carrying my small herding stick. But when a calf wandered toward the river, panic filled my heart. I ran after it, forgetting everything my father taught me about staying calm around cattle. The calf sensed my fear and ran faster. Then I heard my grandfather's voice in my memory: 'Cattle are like children—they follow calm confidence, not frantic energy.' I stopped running, took a deep breath, and began singing the herding song my mother taught me. The calf stopped, turned, and walked back to me. That day, I learned that leadership is about inner peace, not force.",
      moral: "Leadership comes from inner calm and confidence, not force or panic."
    },
    {
      id: 4,
      title: "The Wisdom of Patience",
      category: "Wisdom",
      author: "Elder Tipis Ole Saitoti",
      excerpt: "A young man once asked an elder, 'How do I become wealthy quickly?'",
      fullStory: "A young man once asked an elder, 'How do I become wealthy quickly?' The elder smiled and said, 'Come, help me watch my cattle.' For seven days, the young man accompanied the elder, watching the cattle graze, move to water, and rest under trees. He grew impatient, thinking the elder had forgotten his question. On the seventh day, the elder asked, 'What have you learned?' The young man replied, 'Only that cattle move slowly.' The elder nodded, 'And yet, they grow. They multiply. They become a herd. Wealth, like cattle, cannot be rushed. It grows through daily care, patience, and understanding of natural rhythms. Those who seek quick wealth are like those who try to make grass grow by pulling it—they destroy what they seek to build.'",
      moral: "True wealth grows through patience, consistency, and respect for natural processes."
    },
    {
      id: 5,
      title: "The Girl Who Saved Her Village",
      category: "Legend",
      author: "Mama Kinyua",
      excerpt: "During a terrible drought, when all hope seemed lost, a young girl named Naserian had a dream...",
      fullStory: "During a terrible drought, when all hope seemed lost, a young girl named Naserian had a dream. Enkai showed her a hidden spring deep in the mountains, guarded by a giant serpent. The elders were skeptical—why would Enkai speak to a child? But Naserian's grandmother saw the truth in her eyes. Against tradition, Naserian led a small group to the mountains. They found the spring exactly as described. The serpent appeared, but instead of attacking, it spoke: 'Enkai sent me to test your people. Only those humble enough to listen to a child have the wisdom to receive this gift.' The spring saved the village and still flows today.",
      moral: "Wisdom can come from unexpected sources; humility opens doors that pride keeps closed."
    },
    {
      id: 6,
      title: "The Unity of the Age-Set",
      category: "Personal",
      author: "Warrior Ole Kashu",
      excerpt: "We were seven young men going through warrior initiation together. We thought we were strong individually...",
      fullStory: "We were seven young men going through warrior initiation together. We thought we were strong individually, each trying to prove himself better than the others. One night, our teacher gave us seven sticks and asked each of us to break one. Easy. Then he bound seven sticks together and asked us to break the bundle. None of us could. 'This is age-set,' he said. 'Alone, any of you can be broken. Together, you are unbreakable. Your strength is not your own—it belongs to your brothers.' From that day, we moved as one. When one struggled, six carried him. When celebration came, seven hearts rejoiced together. Thirty years later, those bonds remain stronger than any individual achievement.",
      moral: "Individual strength pales before the power of unity and brotherhood."
    }
  ];

  const categories = ["All", "Creation", "Legend", "Personal", "Wisdom"];

  const filteredStories = selectedCategory === "All"
    ? stories
    : stories.filter(s => s.category === selectedCategory);
  const story = filteredStories[pageIndex];

  useEffect(() => {
    if (!focusNewStory.current) return;
    focusNewStory.current = false;
    headingRef.current?.focus();
  }, [story.id]);

  const turnPage = (step: number) => {
    const target = pageIndex + step;
    if (target < 0 || target >= filteredStories.length) return;
    focusNewStory.current = true;
    setDirection(step);
    setPageIndex(target);
  };

  return (
    <section id="stories" aria-labelledby="stories-heading" className="py-20 px-4 bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <BookOpen aria-hidden="true" className="mx-auto mb-4 size-12 text-red-800" />
          <h2 id="stories-heading" className="text-4xl md:text-5xl mb-4 text-gray-900">
            Stories & Oral Traditions
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Ancient wisdom and personal experiences passed down through generations
          </p>
        </header>

        <figure className="overflow-hidden rounded-t-2xl bg-[#3b1723]">
          <ImageWithFallback
            src={new URL("../../imports/oldman.jpg", import.meta.url).href}
            alt="A man looking over the grasslands at sunset"
            className="block aspect-[3/1] min-h-32 w-full object-cover"
          />
          <figcaption className="px-5 py-4 text-center text-sm text-white sm:text-base">
            “When an elder dies, a library burns” — Maasai saying
          </figcaption>
        </figure>

        <div className="overflow-hidden rounded-b-2xl border border-stone-200 bg-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
            <p className="flex items-center gap-2 font-medium text-stone-900">
              <BookOpen aria-hidden="true" className="size-5 text-red-800" />
              Storybook
            </p>
            <label className="flex flex-wrap items-center gap-2 text-sm text-stone-700">
              Category
              <select
                value={selectedCategory}
                onChange={(event) => {
                  setSelectedCategory(event.target.value);
                  setPageIndex(0);
                  setDirection(1);
                }}
                className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800"
              >
                {categories.map(category => <option key={category} value={category}>{category === "All" ? "All stories" : category}</option>)}
              </select>
            </label>
          </div>
          <div className="overflow-hidden border-y border-stone-200 bg-[#fffbf0] [perspective:1200px]">
            <motion.article
              key={story.id}
              id="storybook-page"
              aria-labelledby="story-title"
              initial={reduceMotion ? false : { rotateY: -direction * 20, opacity: 0.65 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}
              style={{ transformOrigin: direction > 0 ? "left center" : "right center" }}
              className="border-l-4 border-red-800 bg-[#fffbf0] px-5 py-7 sm:px-10 sm:py-9"
            >
              <div className="mx-auto max-w-prose">
                <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-purple-900">
                  {story.category}
                </span>
                <h3 ref={headingRef} id="story-title" tabIndex={-1} className="mb-2 mt-3 scroll-mt-28 rounded-sm font-serif text-3xl text-red-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-800 sm:text-4xl">
                  {story.title}
                </h3>
                <p className="text-sm font-medium text-stone-700">Told by {story.author}</p>
                <p className="my-6 border-t border-amber-900/20 pt-5 text-base leading-relaxed text-stone-900 sm:text-lg">
                  {story.fullStory}
                </p>
                <aside className="rounded-xl bg-red-50 p-4 sm:p-5">
                  <h4 className="mb-1 flex items-center gap-2 font-semibold text-red-900">
                    <Heart aria-hidden="true" className="size-4" />
                    Moral of the Story
                  </h4>
                  <p className="text-stone-800">{story.moral}</p>
                </aside>
              </div>
            </motion.article>
          </div>
          <nav aria-label="Story pages" className="grid grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-4 sm:px-8">
            {[
              { label: "Previous", step: -1, Icon: ArrowLeft, position: "col-start-1" },
              { label: "Next", step: 1, Icon: ArrowRight, position: "col-start-3" },
            ].map(({ label, step, Icon, position }) => {
              const unavailable = pageIndex + step < 0 || pageIndex + step >= filteredStories.length;
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={`${label} story`}
                  aria-controls="storybook-page"
                  aria-disabled={unavailable}
                  onClick={() => turnPage(step)}
                  className={`${position} row-start-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-red-800 bg-red-800 px-2.5 text-sm font-medium text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 aria-disabled:cursor-default aria-disabled:border-stone-200 aria-disabled:bg-stone-100 aria-disabled:text-stone-600 sm:px-4`}
                >
                  {step < 0 && <Icon aria-hidden="true" className="size-4" />}
                  {label}
                  {step > 0 && <Icon aria-hidden="true" className="size-4" />}
                </button>
              );
            })}
            <p aria-live="polite" aria-atomic="true" className="col-start-2 row-start-1 text-center text-sm font-medium text-stone-700">
              Page {pageIndex + 1} of {filteredStories.length}
            </p>
          </nav>
        </div>

        <div className="mt-10 bg-gradient-to-r from-rose-800 to-fuchsia-800 text-white rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl mb-4 text-center">Oral Tradition Lives On</h3>
          <p className="text-xl text-white/90 text-center max-w-3xl mx-auto">
            These stories are more than entertainment—they are education, history, and moral guidance. 
            Every evening, elders gather children and share wisdom through tales that have been perfected 
            over countless generations.
          </p>
        </div>
      </div>
    </section>
  );
}
