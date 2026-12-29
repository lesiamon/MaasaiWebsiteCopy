import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Heart, TrendingUp, Sparkles, Award } from "lucide-react";
import { useState } from "react";

const cattleColors = [
  { color: "Black", coat: "A solid black coat, with deep charcoal tones where light catches the hair.", fill: "#252522", shade: "#4a4843", meaning: "Strength and power", preference: "Highly valued for ceremonies" },
  { color: "Red", coat: "A reddish-brown coat, ranging from warm copper to deep chestnut.", fill: "#9e4630", shade: "#bd7050", meaning: "Courage and vitality", preference: "Preferred by warriors" },
  { color: "White", coat: "A predominantly white coat that may appear ivory or pale cream.", fill: "#fff8e7", shade: "#e6d8bd", meaning: "Purity and peace", preference: "Sacred and ceremonial" },
  { color: "Spotted", coat: "A light coat with irregular dark patches that can vary in size, shape, and placement.", fill: "#fff4dc", shade: "#dfcba8", patches: "#48342b", meaning: "Beauty and uniqueness", preference: "Aesthetically prized" },
];

function CoatIllustration({ coat }: { coat: (typeof cattleColors)[number] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 210" className="block w-full rounded-xl border border-amber-900/15 bg-[#f6e8cb]">
      <circle cx="240" cy="54" r="24" fill="#ecd09b" />
      <path d="M0 130Q52 96 109 119T220 118Q271 96 320 113V210H0Z" fill="#edddaf" />
      <path d="M0 159Q75 142 145 160T320 152V210H0Z" fill="#e3d1a7" />
      <ellipse cx="163" cy="175" rx="112" ry="10" fill="#d6bd91" />
      <g stroke="#47372f" strokeWidth="2" strokeLinejoin="round">
        <path d="M93 119l-5 47h9l12-41m92-8 11 49h9l-5-55" fill={coat.shade} />
        <path d="M73 103c-15 11-14 29-20 39m0 0-5 8 8-2 1-8" fill="none" strokeLinecap="round" />
        <path d="M74 100q8-18 34-18l51 2q19 0 34-10 16-8 33 8l11 14-13 25-17 9-3 43h-11l-6-41q-35 9-75-3l-10 44H91l2-45q-24-4-19-28Z" fill={coat.fill} />
        {coat.patches && <path d="M91 93q17-11 40-5l12 11-10 18-21 5-20-9Zm63 24 12-17 14 1 9 15-14 13-16-2Zm42-35 14-4 13 9-6 15-15-3Z" fill={coat.patches} stroke="none" />}
        <path d="M231 89q-10-11-19-25 3 22 14 30m21-10q13-10 17-25 2 19-10 31" fill="#fff2cd" />
        <path d="M231 88q-18-8-24 2 7 12 21 9m23-13q14-8 24-3-2 13-16 14" fill={coat.shade} />
        <path d="M226 94q5-12 20-11t18 16l-1 16q-4 13-17 14t-16-11Z" fill={coat.fill} />
        <path d="M235 115q13-5 28-1-3 14-16 15t-12-14Z" fill={coat.shade} />
        <circle cx="253" cy="100" r="2.5" fill="#302521" stroke="none" />
      </g>
    </svg>
  );
}

export function CattleCulture() {
  const [colorPage, setColorPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const coat = cattleColors[colorPage];

  const facts = [
    {
      icon: Heart,
      title: "Sacred Bond",
      description: "Cattle are considered a gift from Enkai (God) and are central to spiritual life"
    },
    {
      icon: TrendingUp,
      title: "Wealth Measure",
      description: "Social status and wealth are determined by the size and health of one's herd"
    },
    {
      icon: Sparkles,
      title: "Life Ceremonies",
      description: "Major life events—births, weddings, initiations—are marked with cattle exchanges"
    },
    {
      icon: Award,
      title: "Traditional Medicine",
      description: "Cattle products are used in traditional remedies and nutritional practices"
    }
  ];

  const roles = [
    {
      title: "Economic Foundation",
      description: "Cattle provide milk, meat, and blood—primary sources of nutrition",
      impact: "Sustains families through all seasons"
    },
    {
      title: "Social Currency",
      description: "Used for bride price, dispute resolution, and community support",
      impact: "Strengthens social bonds and obligations"
    },
    {
      title: "Cultural Identity",
      description: "Herding practices and cattle knowledge define Maasai way of life",
      impact: "Preserves traditions across generations"
    },
    {
      title: "Spiritual Connection",
      description: "Cattle link the physical and spiritual worlds through ceremonies",
      impact: "Maintains relationship with Enkai"
    }
  ];

  const cattleVideo = new URL("../../imports/cattle.mp4", import.meta.url).href;

  return (
    <section id="cattle" className="py-20 px-4 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <Heart className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Cattle: The Heart of Maasai Life
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Understanding the profound relationship between the Maasai people and their cattle
          </p>
        </motion.div>

        {/* Hero Image with Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[500px] rounded-2xl overflow-hidden mb-12 shadow-2xl"
        >
          <video
            src={cattleVideo}
            controls
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-12 left-0 right-0 text-center text-white px-8"
          >
            <p className="text-2xl md:text-3xl italic mb-4">
              "God gave us cattle and grass, and we cannot live without them."
            </p>
            <p className="text-xl text-white/80">— Maasai Proverb</p>
          </motion.div>
        </motion.div>

        {/* Key Facts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {facts.map((fact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl p-6 shadow-lg text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="inline-block mb-4"
              >
                <div className="bg-red-100 p-4 rounded-full">
                  <fact.icon className="w-8 h-8 text-red-600" />
                </div>
              </motion.div>
              <h3 className="text-xl mb-3">{fact.title}</h3>
              <p className="text-gray-600">{fact.description}</p>
            </motion.div>
          ))}
        </div>

        <section aria-labelledby="cattle-colors-heading" className="mx-auto mb-12 max-w-4xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
          <header className="px-5 py-6 text-center sm:px-8">
            <h3 id="cattle-colors-heading" className="mb-2 text-2xl text-stone-900 sm:text-3xl">Cattle Colors & Their Significance</h3>
            <p className="text-stone-700">Explore four coat colors and patterns, one page at a time.</p>
          </header>
          <div className="overflow-hidden border-y border-stone-200 bg-[#fffbf0] [perspective:1200px]">
            <motion.article
              key={coat.color}
              id="cattle-color-page"
              aria-labelledby="cattle-color-title"
              initial={reduceMotion ? false : { rotateY: -direction * 20, opacity: 0.65 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}
              style={{ transformOrigin: direction > 0 ? "left center" : "right center" }}
              className="grid items-center gap-6 border-l-4 border-red-800 bg-[#fffbf0] p-5 sm:grid-cols-2 sm:gap-8 sm:p-8"
            >
              <CoatIllustration coat={coat} />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-red-800">Coat guide</p>
                <h4 id="cattle-color-title" className="mb-3 mt-2 font-serif text-3xl text-red-900 sm:text-4xl">{coat.color} coat</h4>
                <p className="text-stone-800">{coat.coat}</p>
                <div className="mt-5 rounded-lg bg-red-50 px-4 py-3">
                  <h5 className="mb-1 text-sm font-semibold text-red-900">Traditional associations</h5>
                  <p className="text-sm text-stone-800">{coat.meaning}. {coat.preference}.</p>
                </div>
              </div>
            </motion.article>
          </div>
          <nav aria-label="Cattle color pages" className="grid grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-4 sm:px-8">
            {[
              { label: "Previous", step: -1, Icon: ArrowLeft, position: "col-start-1" },
              { label: "Next", step: 1, Icon: ArrowRight, position: "col-start-3" },
            ].map(({ label, step, Icon, position }) => {
              const target = colorPage + step;
              const unavailable = target < 0 || target >= cattleColors.length;
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={`${label} cattle color`}
                  aria-controls="cattle-color-page"
                  aria-disabled={unavailable}
                  onClick={() => {
                    if (unavailable) return;
                    setDirection(step);
                    setColorPage(target);
                  }}
                  className={`${position} row-start-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-red-800 bg-red-800 px-2.5 text-sm font-medium text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 aria-disabled:cursor-default aria-disabled:border-stone-200 aria-disabled:bg-stone-100 aria-disabled:text-stone-600 sm:px-4`}
                >
                  {step < 0 && <Icon aria-hidden="true" className="size-4" />}
                  {label}
                  {step > 0 && <Icon aria-hidden="true" className="size-4" />}
                </button>
              );
            })}
            <p aria-live="polite" aria-atomic="true" className="col-start-2 row-start-1 text-center text-sm font-medium text-stone-700">
              Page {colorPage + 1} of {cattleColors.length}
              <span className="sr-only">: {coat.color} coat</span>
            </p>
          </nav>
        </section>

        {/* Roles in Society */}
        <div className="mb-12">
          <h3 className="text-3xl mb-8 text-center">Cattle's Role in Maasai Society</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {roles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 shadow-lg"
              >
                <h4 className="text-2xl mb-3 text-red-600">{role.title}</h4>
                <p className="text-gray-700 mb-3">{role.description}</p>
                <div className="bg-red-50 rounded-lg p-3">
                  <p className="text-sm text-red-800"><strong>Impact:</strong> {role.impact}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Daily Life with Cattle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl mb-4">A Day in the Life of a Herder</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-2 flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-lg"><strong>Dawn:</strong> Release cattle from the boma (enclosure) for grazing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-2 flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-lg"><strong>Morning:</strong> Guide the herd to grazing lands, singing to them</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-2 flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-lg"><strong>Midday:</strong> Lead cattle to water sources, check their health</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-2 flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-lg"><strong>Evening:</strong> Return home, secure cattle in the boma for safety</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-2xl mb-3">Traditional Knowledge</h4>
                <p className="text-white/90">
                  Young boys learn cattle herding from age 5-6, memorizing each animal's unique characteristics, 
                  temperament, and needs. This knowledge is passed down through generations.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-2xl mb-3">Modern Challenges</h4>
                <p className="text-white/90">
                  Climate change, land disputes, and modernization threaten traditional pastoral practices, 
                  but the Maasai continue to adapt while preserving their deep connection to cattle.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
