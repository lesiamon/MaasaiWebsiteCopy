import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";

import happylady from "../../imports/happylady.jpg";
import herograndpa from "../../imports/herograndpa.jpg";
import herograndma from "../../imports/herograndma.jpg";
import mumandchild from "../../imports/mumandchild.jpg";
import circlehands from "../../imports/circlehands.jpg";

const images = [
  { src: happylady, label: "Joy & Pride", placement: "lg:col-span-10", caption: "bottom-8 left-8" },
  { src: herograndpa, label: "Vibrant Spirit", placement: "lg:col-span-10", caption: "bottom-8 right-8" },
  { src: herograndma, label: "Wisdom & Grace", placement: "lg:col-span-7 lg:row-start-2", caption: "top-8 left-8" },
  { src: mumandchild, label: "Tradition", placement: "lg:col-span-7 lg:col-start-[14] lg:row-start-2", caption: "top-8 right-8" },
  { src: circlehands, label: "Unity", placement: "col-span-2 lg:col-span-6 lg:col-start-8 lg:row-start-2", caption: "top-8 left-1/2 -translate-x-1/2" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const scrollToContent = () => {
    document.getElementById("explore")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="relative isolate overflow-hidden bg-stone-950">
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-3 lg:grid-cols-[repeat(20,minmax(0,1fr))] lg:grid-rows-[11fr_9fr]">
        {images.map(({ src, label, placement, caption }, index) => (
          <div key={src} className={`relative min-h-0 min-w-0 overflow-hidden ${placement}`}>
            <ImageWithFallback
              src={src}
              alt={label}
              loading="eager"
              fetchPriority={index === 0 ? "high" : "auto"}
              className="absolute inset-0 block size-full object-cover"
            />
            <p aria-hidden="true" className={`absolute hidden rounded-lg bg-black/75 px-4 py-2 text-xl text-white lg:block ${caption}`}>
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex min-h-svh flex-col items-center justify-center px-4 pb-24 pt-24 text-white">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="max-w-4xl rounded-3xl border border-white/20 bg-black/65 p-6 text-center shadow-2xl backdrop-blur-md sm:p-8 lg:p-12"
        >
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mb-6 text-4xl drop-shadow-2xl sm:text-5xl md:text-7xl lg:text-8xl"
          >
            The Maasai People
          </motion.h1>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mb-8"
          >
            <p className="text-xl md:text-3xl mb-4 text-orange-200 drop-shadow-lg">
              Guardians of East African Heritage
            </p>
            <p className="text-base md:text-xl text-white/95 max-w-2xl mx-auto drop-shadow-lg">
              Discover the rich traditions, vibrant culture, and enduring spirit of the Maasai community
            </p>
          </motion.div>

          <motion.button
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
            onClick={scrollToContent}
            className="rounded-lg bg-red-700 px-5 py-4 text-lg text-white shadow-2xl hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-10"
          >
            Explore Our Culture
          </motion.button>
        </motion.div>

        <button
          type="button"
          aria-label="Scroll to Explore"
          className="absolute bottom-6 grid size-11 place-items-center rounded-full bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          onClick={scrollToContent}
        >
          <ChevronDown aria-hidden="true" className="size-7 text-white" />
        </button>
      </div>
    </div>
  );
}
