import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const scrollToContent = () => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-orange-800 to-red-950"></div>

      {/* Maasai Warriors - Left Side */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute left-0 top-0 h-full w-1/3 hidden md:block"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1769877820291-f5b7ee398ab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYWFzYWklMjB3YXJyaW9yJTIwdHJhZGl0aW9uYWwlMjBkcmVzcyUyMEtlbnlhfGVufDF8fHx8MTc3NTkyNDgzN3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Maasai Warriors"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/50 to-red-900"></div>
      </motion.div>

      {/* Maasai Women - Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute right-0 top-0 h-full w-1/3 hidden md:block"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1743540039517-4616029166fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYWFzYWklMjB3b21lbiUyMGJlYWRlZCUyMGpld2VscnklMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzU5MjQ4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Maasai Women"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-red-900/50 to-red-900"></div>
      </motion.div>

      {/* Mobile Background Images */}
      <div className="absolute inset-0 md:hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1679559436448-b100fe07b325?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjB3YXJyaW9ycyUyMGtlbnlhJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3NTAzNTYwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Maasai People"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      {/* Center Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white px-4 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-5xl md:text-7xl lg:text-8xl mb-6"
          >
            The Maasai People
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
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
            transition={{ duration: 0.8, delay: 1 }}
            whileHover={{ scale: 1.05, backgroundColor: "#dc2626" }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContent}
            className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-lg transition-colors shadow-2xl text-lg"
          >
            Explore Our Culture
          </motion.button>
        </motion.div>

        {/* Floating Image Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-24 left-0 right-0 px-4 hidden lg:block"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-5 gap-4">
            {[
              { src: "/src/imports/istockphoto-1268056856-612x612.jpg", label: "Joy & Pride" },
              { src: "/src/imports/istockphoto-2083578281-612x612.jpg", label: "Vibrant Spirit" },
              { src: "/src/imports/istockphoto-467281455-612x612.jpg", label: "Wisdom & Grace" },
              { src: "/src/imports/istockphoto-1177294165-612x612.jpg", label: "Tradition" },
              { src: "/src/imports/istockphoto-2142620891-612x612.jpg", label: "Unity" }
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-xl shadow-2xl border-4 border-white/20 aspect-square">
                  <ImageWithFallback
                    src={image.src}
                    alt={image.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm text-center">{image.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mobile Gallery - Horizontal Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-24 left-0 right-0 lg:hidden overflow-x-auto hide-scrollbar"
        >
          <div className="flex gap-4 px-4 pb-2">
            {[
              { src: "/src/imports/istockphoto-1268056856-612x612.jpg", label: "Joy & Pride" },
              { src: "/src/imports/istockphoto-2083578281-612x612.jpg", label: "Vibrant Spirit" },
              { src: "/src/imports/istockphoto-467281455-612x612.jpg", label: "Wisdom & Grace" },
              { src: "/src/imports/istockphoto-1177294165-612x612.jpg", label: "Tradition" },
              { src: "/src/imports/istockphoto-2142620891-612x612.jpg", label: "Unity" }
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
                className="flex-shrink-0 w-32 h-32 relative overflow-hidden rounded-xl shadow-xl border-3 border-white/30"
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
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
            opacity: { delay: 1.4 },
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