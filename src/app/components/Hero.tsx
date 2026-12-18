import { useEffect, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

import happylady from "../../imports/happylady.jpg";
import herograndpa from "../../imports/herograndpa.jpg";
import herograndma from "../../imports/herograndma.jpg";
import mumandchild from "../../imports/mumandchild.jpg";
import circlehands from "../../imports/circlehands.jpg";

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToContent = () => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  };

  const images = [
    { src: happylady, label: "Joy & Pride" },
    { src: herograndpa, label: "Vibrant Spirit" },
    { src: herograndma, label: "Wisdom & Grace" },
    { src: mumandchild, label: "Tradition" },
    { src: circlehands, label: "Unity" }
  ];

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-orange-900 to-red-950"></div>

      {/* Large Immersive Images - Desktop */}
      <div className="absolute inset-0 hidden lg:block" style={{ transform: `translateY(${scrollY * 0.35}px)` }}>
        {/* Top Left - Large */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: -100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute top-0 left-0 w-[45%] h-[55%] overflow-hidden shadow-2xl"
          style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)' }}
        >
          <ImageWithFallback
            src={images[0].src}
            alt={images[0].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/40"></div>
          <div className="absolute bottom-8 left-8 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-white text-xl drop-shadow-lg">{images[0].label}</p>
          </div>
        </motion.div>

        {/* Top Right - Large */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="absolute top-0 right-0 w-[45%] h-[55%] overflow-hidden shadow-2xl"
          style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)' }}
        >
          <ImageWithFallback
            src={images[1].src}
            alt={images[1].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-transparent to-black/40"></div>
          <div className="absolute bottom-8 right-8 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-white text-xl drop-shadow-lg">{images[1].label}</p>
          </div>
        </motion.div>

        {/* Bottom Left - Large */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: -100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="absolute bottom-0 left-0 w-[35%] h-[50%] overflow-hidden shadow-2xl"
          style={{ clipPath: 'polygon(0 0, 100% 15%, 100% 100%, 0 100%)' }}
        >
          <ImageWithFallback
            src={images[2].src}
            alt={images[2].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/40"></div>
          <div className="absolute top-8 left-8 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-white text-xl drop-shadow-lg">{images[2].label}</p>
          </div>
        </motion.div>

        {/* Bottom Center - Featured */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute bottom-0 left-[35%] w-[30%] h-[50%] overflow-hidden shadow-2xl"
          style={{ clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0 100%)' }}
        >
          <ImageWithFallback
            src={images[4].src}
            alt={images[4].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/30"></div>
          <div className="absolute top-8 left-0 right-0 text-center">
            <div className="inline-block bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
              <p className="text-white text-xl drop-shadow-lg">{images[4].label}</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Right - Large */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="absolute bottom-0 right-0 w-[35%] h-[50%] overflow-hidden shadow-2xl"
          style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 100%, 0 100%)' }}
        >
          <ImageWithFallback
            src={images[3].src}
            alt={images[3].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/40"></div>
          <div className="absolute top-8 right-8 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-white text-xl drop-shadow-lg">{images[3].label}</p>
          </div>
        </motion.div>
      </div>

      {/* Mobile - Full Screen Images Grid */}
      <div className="absolute inset-0 lg:hidden grid grid-cols-2 grid-rows-3">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative overflow-hidden"
        >
          <ImageWithFallback
            src={images[0].src}
            alt={images[0].label}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative overflow-hidden"
        >
          <ImageWithFallback
            src={images[1].src}
            alt={images[1].label}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative overflow-hidden"
        >
          <ImageWithFallback
            src={images[2].src}
            alt={images[2].label}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative overflow-hidden"
        >
          <ImageWithFallback
            src={images[3].src}
            alt={images[3].label}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative overflow-hidden col-span-2"
        >
          <ImageWithFallback
            src={images[4].src}
            alt={images[4].label}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60"></div>
      </div>

      {/* Center Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white px-4 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center max-w-4xl bg-black/40 backdrop-blur-md p-8 lg:p-12 rounded-3xl border border-white/20 shadow-2xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl mb-6 drop-shadow-2xl"
          >
            The Maasai People
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            whileHover={{ scale: 1.05, backgroundColor: "#dc2626" }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContent}
            className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-lg transition-colors shadow-2xl text-lg"
          >
            Explore Our Culture
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 1.6 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
          className="absolute bottom-8 cursor-pointer"
          onClick={scrollToContent}
        >
          <ChevronDown className="w-8 h-8 text-white drop-shadow-lg" />
        </motion.div>
      </div>
    </div>
  );
}