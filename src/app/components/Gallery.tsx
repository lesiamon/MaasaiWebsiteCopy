import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { Skeleton, useReady } from "./ui/Skeleton";

const images = [
  // Local repo images
  { src: new URL("../../imports/mumandchild.jpg", import.meta.url).href, alt: "Maasai Woman and Child" },
  { src: new URL("../../imports/villagesunset.jpg", import.meta.url).href, alt: "Maasai Village Sunset" },
  { src: new URL("../../imports/warrior.jpg", import.meta.url).href, alt: "Maasai Warrior" },
  { src: new URL("../../imports/villageroundboma.jpg", import.meta.url).href, alt: "Maasai Village Round Boma" },
  { src: new URL("../../imports/oldman.jpg", import.meta.url).href, alt: "Maasai Elder" },
  { src: new URL("../../imports/middleofvillage.jpg", import.meta.url).href, alt: "Heart of the Village" },
  { src: new URL("../../imports/twomenjumping.jpg", import.meta.url).href, alt: "Warriors Jumping — Adumu" },
  { src: new URL("../../imports/happylady.jpg", import.meta.url).href, alt: "Maasai Woman — Joy & Pride" },
  { src: new URL("../../imports/boys.jpg", import.meta.url).href, alt: "Maasai Boys" },
  { src: new URL("../../imports/ladychild.jpg", import.meta.url).href, alt: "Maasai Lady and Child" },
  // Warrior & culture — Unsplash
  { src: "https://images.unsplash.com/photo-1580394640019-00d34094ae13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Woman with Stick" },
  { src: "https://images.unsplash.com/photo-1704494785222-7ee39e82f88c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Group in Traditional Dress" },
  { src: "https://images.unsplash.com/photo-1686716804051-30c28572427c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Men Together" },
  { src: "https://images.unsplash.com/photo-1769877820291-f5b7ee398ab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Warriors with Spears and Shields" },
  { src: "https://images.unsplash.com/photo-1601419939044-6080a1b9b446?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Woman in Red" },
  { src: "https://images.unsplash.com/photo-1563378815186-e1f885990b08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Smiling Maasai Man" },
  { src: "https://images.unsplash.com/photo-1586397868013-e4c08ba96fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Warrior on the Plains" },
  { src: "https://images.unsplash.com/photo-1605302596013-2c0a199ec2b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Woman with Silver Necklace" },
  { src: "https://images.unsplash.com/photo-1585532280453-56497fa88bbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Beadwork Bracelets" },
  { src: "https://images.unsplash.com/photo-1704494785126-9fa711d245f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080", alt: "Maasai Cultural Gathering" },
];

export function Gallery() {
  const ready = useReady(450);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  function goTo(index: number) {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  }

  function prev() { goTo((active - 1 + images.length) % images.length); }
  function next() { goTo((active + 1) % images.length); }

  return (
    <section id="gallery" className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center bg-red-100 rounded-full p-4 mb-4">
            <Images className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-4xl md:text-5xl text-gray-900">Gallery</h2>
          <p className="text-gray-500 mt-3">A visual journey through Maasai life and culture</p>
        </motion.div>

        {/* Main slider */}
        {!ready ? (
          <Skeleton className="rounded-3xl h-[480px] md:h-[560px] w-full mb-6" />
        ) : (
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black h-[480px] md:h-[560px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ x: direction * 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction * -100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={images[active].src}
                alt={images[active].alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-6 left-8 text-white text-xl font-medium"
              >
                {images[active].alt}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-3 transition-all">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-3 transition-all">
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute top-4 right-6 bg-black/40 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full">
            {active + 1} / {images.length}
          </div>
        </div>
        )}

        {/* Thumbnail strip */}
        <div className="flex gap-3 mt-4 justify-center overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`flex-shrink-0 rounded-xl overflow-hidden transition-all duration-300 ${
                active === i ? "ring-4 ring-red-500 scale-105 shadow-lg" : "opacity-60 hover:opacity-90"
              }`}
            >
              <ImageWithFallback src={img.src} alt={img.alt} className="w-20 h-14 object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
