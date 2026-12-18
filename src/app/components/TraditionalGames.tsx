import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Trophy, Users, Target, Zap, ChevronLeft, ChevronRight } from "lucide-react";

const games = [
  {
    name: "Adumu",
    subtitle: "The Jumping Dance",
    description: "Competitive jumping where warriors display strength and agility in a circle, soaring as high as possible while the crowd chants.",
    players: "Young warriors (Moran)",
    rules: [
      "Warriors form a circle and take turns jumping",
      "Must keep body straight and land in the same spot",
      "Height and form determine the winner",
      "Accompanied by rhythmic chanting"
    ],
    significance: "Displays warrior prowess and attracts potential marriage partners",
    icon: Zap,
    color: "from-red-600 to-red-800",
    accent: "bg-red-100 text-red-700",
    image: "https://images.unsplash.com/photo-1533645782036-997947a9d529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYWFzYWklMjB3YXJyaW9yJTIwanVtcGluZyUyMGFkdW11JTIwZGFuY2V8ZW58MXx8fHwxNzgxMjU1NDc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    name: "Enkeshui",
    subtitle: "Spear Throwing",
    description: "Traditional hunting and combat skill competition testing accuracy, power, and technique — a rite of passage for every Maasai warrior.",
    players: "Warriors and boys in training",
    rules: [
      "Throw spear at moving or stationary target",
      "Accuracy and distance both matter",
      "Must demonstrate proper throwing technique",
      "Competition held during ceremonies"
    ],
    significance: "Essential skill for protecting cattle and hunting prey",
    icon: Target,
    color: "from-orange-600 to-red-700",
    accent: "bg-orange-100 text-orange-700",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    name: "Rungu Throwing",
    subtitle: "Club Precision Contest",
    description: "A wooden throwing club competition testing precision at both ground and aerial targets. Training begins in childhood.",
    players: "All ages, primarily young men",
    rules: [
      "Throw the rungu (wooden club) at a target",
      "Points awarded for accuracy and technique",
      "Can be thrown at ground or aerial targets",
      "Children begin training early"
    ],
    significance: "Practical skill for herding and self-defense",
    icon: Target,
    color: "from-amber-600 to-orange-700",
    accent: "bg-amber-100 text-amber-700",
    image: "https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    name: "Olturoto",
    subtitle: "Traditional Wrestling",
    description: "Warriors of the same age-set grapple under elder supervision, relying on technique and strength — striking is forbidden.",
    players: "Young warriors of the same age-set",
    rules: [
      "No striking — only grappling allowed",
      "Winner brings opponent to the ground",
      "Matches overseen by respected elders",
      "Demonstrates strength and technique"
    ],
    significance: "Builds warrior bonds and demonstrates physical prowess",
    icon: Users,
    color: "from-red-700 to-rose-800",
    accent: "bg-rose-100 text-rose-700",
    image: "https://images.unsplash.com/photo-1504025468847-0e438279542c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    name: "Cattle Counting",
    subtitle: "Memory & Herding Game",
    description: "Children compete to memorize and identify individual cattle by color pattern among large herds — essential training disguised as play.",
    players: "Children and young herders",
    rules: [
      "Memorize cattle by color pattern",
      "Identify individual animals in large herds",
      "Quick recall competitions with peers",
      "Practical training for daily herding"
    ],
    significance: "Develops essential herding skills from a young age",
    icon: Trophy,
    color: "from-yellow-600 to-amber-700",
    accent: "bg-yellow-100 text-yellow-700",
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    name: "Stone Throwing",
    subtitle: "Distance & Accuracy Contest",
    description: "Children and adolescents compete for distance and precision, developing the coordination needed for hunting and predator defense.",
    players: "Children and adolescents",
    rules: [
      "Throw stones at targets or for maximum distance",
      "Develops hand-eye coordination",
      "Team or individual formats",
      "Part of daily play and skills training"
    ],
    significance: "Hunting preparation and predator defense skill-building",
    icon: Target,
    color: "from-orange-500 to-red-600",
    accent: "bg-orange-100 text-orange-700",
    image: "https://images.unsplash.com/photo-1714327677109-ebb5595fef47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
];

export function TraditionalGames() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  function goTo(index: number) {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  }

  function prev() {
    const next = (active - 1 + games.length) % games.length;
    goTo(next);
  }

  function next() {
    const n = (active + 1) % games.length;
    goTo(n);
  }

  const game = games[active];
  const Icon = game.icon;

  return (
    <section id="games" className="py-20 px-4 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center bg-red-100 rounded-full p-4 mb-4">
            <Trophy className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">Traditional Maasai Games & Sports</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Games that build strength, skill, and community bonds while preserving warrior traditions
          </p>
        </motion.div>

        {/* Sliding Tab Bar */}
        <div className="flex overflow-x-auto gap-2 pb-3 mb-8 scrollbar-hide justify-start md:justify-center">
          {games.map((g, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                active === i
                  ? "bg-red-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-600 hover:bg-red-50 hover:text-red-600 border border-gray-200"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* Slide Panel */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-white">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ x: direction * 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction * -80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="grid md:grid-cols-2 h-[520px]"
            >
              {/* Image side */}
              <div className="relative h-64 md:h-full">
                <ImageWithFallback
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-60`} />
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 w-fit mb-3">
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{game.subtitle}</span>
                  </div>
                  <h3 className="text-4xl font-bold mb-1">{game.name}</h3>
                  <p className="text-white/85 text-base leading-relaxed">{game.description}</p>
                </div>
              </div>

              {/* Content side */}
              <div className="p-8 md:p-10 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className={`inline-flex items-center gap-2 ${game.accent} rounded-full px-4 py-1.5 text-sm font-medium mb-6`}>
                    <Users className="w-4 h-4" />
                    {game.players}
                  </div>

                  <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-3">How to Play</h4>
                  <ul className="space-y-3 mb-8">
                    {game.rules.map((rule, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                        <span className="text-gray-700">{rule}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-5">
                    <p className="text-xs uppercase tracking-widest text-orange-500 mb-1">Cultural Significance</p>
                    <p className="text-gray-700">{game.significance}</p>
                  </div>
                </div>

                {/* Navigation arrows */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                  <span className="text-sm text-gray-400">{active + 1} / {games.length}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={prev}
                      className="p-2.5 rounded-full border border-gray-200 hover:bg-red-50 hover:border-red-300 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={next}
                      className="p-2.5 rounded-full border border-gray-200 hover:bg-red-50 hover:border-red-300 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-red-600 to-orange-600 text-white rounded-2xl p-8"
          >
            <Trophy className="w-10 h-10 mb-4 opacity-80" />
            <h3 className="text-xl font-semibold mb-3">Traditional Meets Modern</h3>
            <p className="text-white/85 leading-relaxed">
              Many Maasai excel in modern athletics, particularly long-distance running.
              The endurance built through herding and traditional games translates perfectly
              to track and field — several Olympic champions carry Maasai heritage.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-8 shadow-md"
          >
            <Users className="w-10 h-10 text-red-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Community & Competition</h3>
            <p className="text-gray-600 leading-relaxed">
              Games bring communities together during ceremonies and festivals, teaching
              respect, fair play, and the value of preparation. Children learn through
              observation, with elders passing down technique and tradition across generations.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
