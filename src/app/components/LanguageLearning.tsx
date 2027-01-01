import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, Award, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import familyPhoto from "../../imports/mumandchild.jpg";
import elderPhoto from "../../imports/herograndpa.jpg";
import villagePhoto from "../../imports/middleofvillage.jpg";

const STORAGE_KEY = "maasai-learned-phrases";

const learningTips = [
  { title: "Practice Daily", image: familyPhoto, alt: "A Maasai mother and child", position: "50% 42%", detail: "Spend 10 minutes a day reviewing familiar phrases and trying one new word." },
  { title: "Say It Out Loud", image: elderPhoto, alt: "Portrait of a Maasai elder", position: "50% 40%", detail: "Use the pronunciation guide to say each phrase slowly, then repeat it without reading." },
  { title: "Cultural Context", image: villagePhoto, alt: "Daily life in a Maasai village", position: "50% 55%", detail: "Practice phrases in a situation where you’d use them, like greeting someone or thanking a host." },
];

function loadLearned(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function saveLearned(set: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}

interface Phrase {
  maa: string;
  english: string;
  pronunciation: string;
  category: string;
}

export function LanguageLearning() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [learned, setLearned] = useState<Set<string>>(loadLearned);
  const reduceMotion = useReducedMotion();

  const toggleLearned = (maa: string) => {
    setLearned(prev => {
      const next = new Set(prev);
      if (next.has(maa)) next.delete(maa);
      else next.add(maa);
      saveLearned(next);
      return next;
    });
  };

  const phrases: Phrase[] = [
    { maa: "Sopa", english: "Hello", pronunciation: "SO-pa", category: "Greetings" },
    { maa: "Ashe oleng", english: "Thank you very much", pronunciation: "AH-shay oh-LENG", category: "Greetings" },
    { maa: "Takwenya", english: "Goodbye", pronunciation: "tahk-WHEN-ya", category: "Greetings" },
    { maa: "Kaserian engai", english: "How are you?", pronunciation: "kah-SEHR-ee-an en-GUY", category: "Greetings" },
    { maa: "Meishipai", english: "I am fine", pronunciation: "may-SHIP-eye", category: "Responses" },
    { maa: "Koore", english: "Please", pronunciation: "KOH-reh", category: "Courtesy" },
    { maa: "Sere", english: "Peace", pronunciation: "SEH-reh", category: "Common" },
    { maa: "Ndaa", english: "Yes", pronunciation: "n-DAH", category: "Responses" },
    { maa: "Mme", english: "No", pronunciation: "m-MEH", category: "Responses" },
    { maa: "Enkare", english: "Water", pronunciation: "en-KAH-reh", category: "Nature" },
    { maa: "Enkima", english: "Food", pronunciation: "en-KEE-mah", category: "Daily Life" },
    { maa: "Enkang", english: "Home/Village", pronunciation: "en-KAHNG", category: "Daily Life" },
    { maa: "Enkai", english: "God/Sky", pronunciation: "en-KAI", category: "Spiritual" },
    { maa: "Inkishu", english: "Cattle", pronunciation: "in-KEE-shoo", category: "Nature" },
    { maa: "Oltarakwai", english: "Boy", pronunciation: "ol-tah-rah-KWAI", category: "People" },
    { maa: "Entarakwai", english: "Girl", pronunciation: "en-tah-rah-KWAI", category: "People" },
    { maa: "Olkitok", english: "Young warrior", pronunciation: "ol-KEE-tok", category: "People" },
    { maa: "Kokoo", english: "Very good", pronunciation: "koh-KOH", category: "Expressions" },
    { maa: "Sidai", english: "Fine/Good", pronunciation: "see-DAI", category: "Expressions" },
    { maa: "Oltau", english: "Lion", pronunciation: "ol-TAU", category: "Wildlife" }
  ];

  const categories = ["All", ...Array.from(new Set(phrases.map(p => p.category)))];

  const filteredPhrases = selectedCategory === "All" 
    ? phrases 
    : phrases.filter(p => p.category === selectedCategory);

  const phrase = filteredPhrases[pageIndex];
  const isLearned = learned.has(phrase.maa);

  const turnPage = (step: number) => {
    const next = pageIndex + step;
    if (next < 0 || next >= filteredPhrases.length) return;
    setDirection(step);
    setPageIndex(next);
  };

  return (
    <section id="language" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <BookOpen aria-hidden="true" className="w-12 h-12 text-red-700 mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Learn Maa Language
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore essential Maa phrases one page at a time.
          </p>
        </div>

        {/* Progress bar */}
        {learned.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto mb-6 bg-white dark:bg-[#2a1810] rounded-xl px-6 py-4 shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-[#f5e6d3]">
                Your progress
              </span>
              <span className="text-sm font-bold text-red-600">
                {learned.size} / {phrases.length} phrases learned
              </span>
            </div>
            <div className="h-2 bg-gray-100 dark:bg-[#3d2215] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-red-600 to-orange-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(learned.size / phrases.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            {learned.size === phrases.length && (
              <p className="text-green-600 text-xs font-medium mt-2">
                You have learned all phrases! Congratulations.
              </p>
            )}
          </motion.div>
        )}

        <div className="max-w-3xl mx-auto mb-12 rounded-2xl border border-stone-200 bg-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-7">
            <p className="flex items-center gap-2 font-medium text-stone-800">
              <BookOpen aria-hidden="true" className="size-5 text-red-700" />
              Maa phrasebook
            </p>
            <label className="flex flex-wrap items-center gap-2 text-sm text-stone-700">
              Topic
              <select
                value={selectedCategory}
                onChange={(event) => {
                  setSelectedCategory(event.target.value);
                  setPageIndex(0);
                  setDirection(1);
                }}
                className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>{category === "All" ? "All topics" : category}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="overflow-hidden border-y border-stone-200 bg-amber-50/60 [perspective:1200px]">
            <motion.article
              key={phrase.maa}
              id="maa-phrase-page"
              initial={reduceMotion ? false : { rotateY: direction * -24, opacity: 0.55 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}
              style={{ transformOrigin: direction > 0 ? "left center" : "right center" }}
              className="min-h-80 border-l-4 border-red-800 bg-[#fffbf0] px-5 py-7 sm:px-8"
            >
              <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-800">
                {phrase.category}
              </span>
              <h3 lang="mas" className="mb-2 mt-5 font-serif text-4xl text-red-900 sm:text-5xl">{phrase.maa}</h3>
              <p className="text-xl text-stone-900">{phrase.english}</p>
              <dl className="my-5 border-t border-amber-900/20 pt-4">
                <dt className="text-sm font-medium text-stone-700">Pronunciation</dt>
                <dd className="mt-1 text-base text-stone-900">{phrase.pronunciation}</dd>
              </dl>
              <button
                type="button"
                onClick={() => toggleLearned(phrase.maa)}
                aria-label={`Mark ${phrase.maa} as learned`}
                aria-pressed={isLearned}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${
                  isLearned ? "bg-green-100 text-green-900 hover:bg-green-200" : "bg-stone-100 text-stone-900 hover:bg-stone-200"
                }`}
              >
                <CheckCircle2 aria-hidden="true" className="size-5" />
                {isLearned ? "Learned" : "Mark as learned"}
              </button>
            </motion.article>
          </div>
          <nav aria-label="Phrasebook pages" className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-7">
            <p aria-live="polite" aria-atomic="true" className="basis-full text-center text-sm font-medium text-stone-700 sm:order-2 sm:basis-auto">
              Page {pageIndex + 1} of {filteredPhrases.length}
              <span className="sr-only">: {phrase.maa}, {phrase.english}</span>
            </p>
            {([
              { label: "Previous", step: -1, Icon: ArrowLeft, atEnd: pageIndex === 0, order: "sm:order-1" },
              { label: "Next", step: 1, Icon: ArrowRight, atEnd: pageIndex === filteredPhrases.length - 1, order: "sm:order-3" },
            ]).map(({ label, step, Icon, atEnd, order }) => (
              <button
                key={label}
                type="button"
                aria-label={`${label} page`}
                aria-disabled={atEnd}
                aria-controls="maa-phrase-page"
                onClick={() => turnPage(step)}
                className={`${order} inline-flex min-h-11 items-center gap-2 rounded-lg border border-red-800 bg-red-800 px-3 text-sm font-medium text-white hover:bg-red-900 aria-disabled:cursor-default aria-disabled:border-stone-200 aria-disabled:bg-stone-100 aria-disabled:text-stone-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700`}
              >
                {step < 0 && <Icon aria-hidden="true" className="size-4" />}
                {label}
                {step > 0 && <Icon aria-hidden="true" className="size-4" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Learning Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {learningTips.map(({ title, image, alt, position, detail }) => (
            <article key={title} className="min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm dark:border-stone-700 dark:bg-stone-900">
              <div className="relative aspect-[3/2] bg-stone-200">
                <ImageWithFallback src={image} alt={alt} className="absolute inset-0 block size-full object-cover" style={{ objectPosition: position }} />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="mb-2 text-xl font-semibold text-stone-900 dark:text-stone-50">{title}</h3>
                <p className="text-base leading-relaxed text-stone-700 dark:text-stone-200">{detail}</p>
              </div>
            </article>
          ))}
        </motion.div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl mb-6 text-center">Did You Know?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h4 className="text-lg mb-2">Maa is Tonal</h4>
                <p className="text-gray-600">The meaning of words can change based on pitch and intonation</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h4 className="text-lg mb-2">Oral Tradition</h4>
                <p className="text-gray-600">Maa was traditionally an oral language, passed down through storytelling</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
