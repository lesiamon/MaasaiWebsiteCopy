import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const scrollToContent = () => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  };

  const images = [
    { src: "/src/imports/istockphoto-1268056856-612x612.jpg", label: "Joy & Pride" },
    { src: "/src/imports/istockphoto-2083578281-612x612.jpg", label: "Vibrant Spirit" },
    { src: "/src/imports/istockphoto-467281455-612x612.jpg", label: "Wisdom & Grace" },
    { src: "/src/imports/istockphoto-1177294165-612x612.jpg", label: "Tradition" },
    { src: "/src/imports/istockphoto-2142620891-612x612.jpg", label: "Unity" }
  ];

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-orange-800 to-red-950"></div>

      {/* Decorative Images - Desktop Layout */}
      <div className="absolute inset-0 hidden lg:block">
        {/* Top Left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute top-20 left-10 w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 transform -rotate-3"
        >
          <ImageWithFallback
            src={images[0].src}
            alt={images[0].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
        </motion.div>

        {/* Top Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute top-32 right-10 w-56 h-56 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 transform rotate-3"
        >
          <ImageWithFallback
            src={images[1].src}
            alt={images[1].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-black/20 to-transparent"></div>
        </motion.div>

        {/* Bottom Left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="absolute bottom-32 left-20 w-60 h-60 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 transform rotate-2"
        >
          <ImageWithFallback
            src={images[2].src}
            alt={images[2].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
        </motion.div>

        {/* Bottom Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute bottom-20 right-20 w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 transform -rotate-2"
        >
          <ImageWithFallback
            src={images[3].src}
            alt={images[3].label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tl from-black/20 to-transparent"></div>
        </motion.div>
      </div>

      {/* Mobile Background - Single Featured Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 lg:hidden"
      >
        <ImageWithFallback
          src={images[4].src}
          alt={images[4].label}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
      </motion.div>

      {/* Center Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white px-4 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl mb-6"
          >
            The Maasai People
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mb-8"
          >
            <p className="text-xl md:text-3xl mb-4 text-orange-200">
              Guardians of East African Heritage
            </p>
            <p className="text-base md:text-xl text-white/90 max-w-2xl mx-auto">
              Discover the rich traditions, vibrant culture, and enduring spirit of the Maasai community
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            whileHover={{ scale: 1.05, backgroundColor: "#dc2626" }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContent}
            className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-lg transition-colors shadow-2xl text-lg"
          >
            Explore Our Culture
          </motion.button>
        </motion.div>

        {/* Featured Image Showcase - Desktop Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-24 left-1/2 transform -translate-x-1/2 hidden lg:block"
        >
          <div className="relative w-80 h-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/40">
            <ImageWithFallback
              src={images[4].src}
              alt={images[4].label}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-white text-lg">{images[4].label}</p>
            </div>
          </div>
        </motion.div>

        {/* Mobile Gallery - Horizontal Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-20 left-0 right-0 lg:hidden overflow-x-auto hide-scrollbar"
        >
          <div className="flex gap-4 px-4 pb-2">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
                className="flex-shrink-0 w-32 h-32 relative overflow-hidden rounded-xl shadow-xl border-3 border-white/40"
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-white text-xs text-center">{image.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
          <ChevronDown className="w-8 h-8 text-white" />
        </motion.div>
      </div>
    </div>
  );
}