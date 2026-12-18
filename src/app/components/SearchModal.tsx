import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, ArrowRight } from "lucide-react";
import Fuse from "fuse.js";
import { useNavigate } from "react-router";

export interface SearchEntry {
  title: string;
  description: string;
  category: string;
  route: string;
  anchor?: string;
}

const INDEX: SearchEntry[] = [
  // Culture page
  { title: "Who Are the Maasai?", description: "Origin stories, identity, and the Nile connection", category: "Culture", route: "/culture", anchor: "about" },
  { title: "Traditions & Ceremonies", description: "Age-set system, rites of passage, and living customs", category: "Culture", route: "/culture", anchor: "culture" },
  { title: "Maasai History Timeline", description: "Key moments from ancient origins to the present day", category: "Culture", route: "/culture", anchor: "timeline" },
  { title: "Cattle Culture", description: "Why cattle are the heart of Maasai life and economy", category: "Culture", route: "/culture", anchor: "cattle" },
  { title: "Daily Life & Lifestyle", description: "Food, clothing, shelter, and day-to-day rhythms", category: "Culture", route: "/culture", anchor: "lifestyle" },
  { title: "Stories & Oral Traditions", description: "Folklore, proverbs, and narrative heritage", category: "Culture", route: "/culture", anchor: "stories" },
  // Experience page
  { title: "Music Player", description: "Listen to traditional Maasai songs and chants", category: "Experience", route: "/experience", anchor: "music" },
  { title: "Virtual Village Tour", description: "Explore an enkang (Maasai homestead) virtually", category: "Experience", route: "/experience", anchor: "village" },
  { title: "Traditional Games & Sports", description: "Adumu jumping, stick games, and warrior contests", category: "Experience", route: "/experience", anchor: "games" },
  { title: "Workshops", description: "Join beading, spear-making, and cooking workshops", category: "Experience", route: "/experience", anchor: "workshops" },
  // Shop page
  { title: "Beadwork Shop", description: "Handmade Maasai necklaces, bracelets, and earrings", category: "Shop", route: "/shop", anchor: "beadwork" },
  { title: "Book Shop", description: "Books on Maasai culture, history, and language", category: "Shop", route: "/shop", anchor: "books" },
  // Learn page
  { title: "Learn Maa Language", description: "Phrases, pronunciation guides, and vocabulary", category: "Learn", route: "/learn", anchor: "language" },
  { title: "Cultural Calendar", description: "Upcoming Maasai festivals, ceremonies, and events", category: "Learn", route: "/learn", anchor: "calendar" },
  { title: "Recipes", description: "Traditional Maasai food and cooking methods", category: "Learn", route: "/learn", anchor: "recipes" },
  // Gallery page
  { title: "Photo Gallery", description: "Images of Maasai warriors, women, villages, and wildlife", category: "Gallery", route: "/gallery" },
  { title: "Video Stories", description: "Short documentary clips of Maasai life", category: "Gallery", route: "/gallery", anchor: "video" },
  { title: "Photo Contest", description: "Submit your own photographs of Maasai culture", category: "Gallery", route: "/gallery", anchor: "contest" },
  // Community page
  { title: "Community Stories", description: "First-hand testimonials from Maasai community members", category: "Community", route: "/community", anchor: "testimonials" },
  { title: "Newsletter", description: "Sign up for Maasai cultural updates", category: "Community", route: "/community", anchor: "newsletter" },
  { title: "Support & Donations", description: "Help fund education, water, and conservation projects", category: "Community", route: "/community", anchor: "support" },
  { title: "FAQ", description: "Common questions about Maasai culture and this site", category: "Community", route: "/community", anchor: "faq" },
  // Visit page
  { title: "Visit & Plan Your Trip", description: "Travel tips, best times to visit, and cultural etiquette", category: "Visit", route: "/visit" },
  { title: "Interactive Map", description: "Explore Maasai territories across Kenya and Tanzania", category: "Visit", route: "/visit", anchor: "map" },
  // Maa language words (subset)
  { title: "Sopa — Hello in Maa", description: "Pronunciation: SO-pa", category: "Language", route: "/learn", anchor: "language" },
  { title: "Enkare — Water", description: "Pronunciation: en-KAH-reh", category: "Language", route: "/learn", anchor: "language" },
  { title: "Enkai — God / Sky", description: "Pronunciation: en-KAI", category: "Language", route: "/learn", anchor: "language" },
  { title: "Inkishu — Cattle", description: "Pronunciation: in-KEE-shoo", category: "Language", route: "/learn", anchor: "language" },
  { title: "Ashe oleng — Thank you very much", description: "Pronunciation: AH-shay oh-LENG", category: "Language", route: "/learn", anchor: "language" },
  { title: "Sere — Peace", description: "Pronunciation: SEH-reh", category: "Language", route: "/learn", anchor: "language" },
];

const fuse = new Fuse(INDEX, {
  keys: ["title", "description", "category"],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 2,
});

const CATEGORY_COLORS: Record<string, string> = {
  Culture:   "bg-red-100 text-red-700",
  Experience:"bg-orange-100 text-orange-700",
  Shop:      "bg-yellow-100 text-yellow-700",
  Learn:     "bg-blue-100 text-blue-700",
  Gallery:   "bg-purple-100 text-purple-700",
  Community: "bg-green-100 text-green-700",
  Visit:     "bg-teal-100 text-teal-700",
  Language:  "bg-indigo-100 text-indigo-700",
};

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchEntry[]>([]);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setActive(0);
      return;
    }
    const hits = fuse.search(query).slice(0, 8).map(r => r.item);
    setResults(hits);
    setActive(0);
  }, [query]);

  const go = useCallback((entry: SearchEntry) => {
    onClose();
    const path = entry.anchor ? `${entry.route}#${entry.anchor}` : entry.route;
    navigate(path);
  }, [navigate, onClose]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown")  { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp")    { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && results[active]) go(results[active]);
    if (e.key === "Escape") onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9990] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[9991] w-full max-w-xl px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
          >
            <div className="bg-white dark:bg-[#2a1810] rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-orange-900">
              {/* Input row */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-orange-900/40">
                <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Search Maasai heritage…"
                  className="flex-1 bg-transparent text-gray-900 dark:text-[#f5e6d3] placeholder-gray-400 dark:placeholder-[#9a7255] outline-none text-base"
                  aria-autocomplete="list"
                  aria-controls="search-results"
                  aria-activedescendant={results[active] ? `sr-${active}` : undefined}
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-orange-300"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Results */}
              <ul id="search-results" role="listbox" className="max-h-80 overflow-y-auto">
                {results.length === 0 && query.trim().length >= 2 && (
                  <li className="px-5 py-8 text-center text-gray-400 dark:text-[#9a7255] text-sm">
                    No results for &ldquo;{query}&rdquo;
                  </li>
                )}
                {results.length === 0 && query.trim().length < 2 && (
                  <li className="px-5 py-6 text-center text-gray-400 dark:text-[#9a7255] text-sm">
                    Type to search across all sections
                  </li>
                )}
                {results.map((entry, i) => (
                  <li key={i} id={`sr-${i}`} role="option" aria-selected={i === active}>
                    <button
                      onClick={() => go(entry)}
                      onMouseEnter={() => setActive(i)}
                      className={`w-full text-left flex items-center gap-3 px-4 py-3 transition-colors ${
                        i === active
                          ? "bg-red-50 dark:bg-[#3d2215]"
                          : "hover:bg-gray-50 dark:hover:bg-[#3d2215]/60"
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[entry.category] ?? "bg-gray-100 text-gray-600"}`}>
                            {entry.category}
                          </span>
                          <span className="text-sm font-medium text-gray-900 dark:text-[#f5e6d3] truncate">
                            {entry.title}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-[#c4956a] truncate">
                          {entry.description}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300 dark:text-[#9a7255] flex-shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>

              {/* Footer hint */}
              <div className="flex items-center gap-4 px-4 py-2 border-t border-gray-100 dark:border-orange-900/40 text-xs text-gray-400 dark:text-[#9a7255]">
                <span><kbd className="bg-gray-100 dark:bg-[#3d2215] px-1.5 py-0.5 rounded text-xs">↑↓</kbd> navigate</span>
                <span><kbd className="bg-gray-100 dark:bg-[#3d2215] px-1.5 py-0.5 rounded text-xs">↵</kbd> open</span>
                <span><kbd className="bg-gray-100 dark:bg-[#3d2215] px-1.5 py-0.5 rounded text-xs">Esc</kbd> close</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
