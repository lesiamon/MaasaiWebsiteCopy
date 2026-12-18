import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Home, MapPin, Eye, Move, ChevronRight } from "lucide-react";
import { useState } from "react";

interface TourStop {
  id: number;
  name: string;
  description: string;
  details: string[];
  image: string;
}

export function VillageTour() {
  const [currentStop, setCurrentStop] = useState(0);
  const [isViewing, setIsViewing] = useState(false);

  const tourStops: TourStop[] = [
    {
      id: 1,
      name: "Village Entrance (Enkang Gate)",
      description: "The traditional entrance to a Maasai village, protected by thorn fences",
      details: [
        "Thorn fence (enkang) protects from wild animals",
        "Single entrance for security and control",
        "Boma structure surrounds entire village",
        "Rebuilt every 5-10 years as needed"
      ],
      image: "https://images.unsplash.com/photo-1759217801409-f95619d6c1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGFmcmljYW4lMjB2aWxsYWdlJTIwaHV0c3xlbnwxfHx8fDE3NzE1NzY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      name: "Central Cattle Enclosure",
      description: "The heart of the village where cattle are kept at night for protection",
      details: [
        "Circular design in center of village",
        "Surrounded by family homes",
        "Protected from predators",
        "Morning and evening gathering place"
      ],
      image: "https://images.unsplash.com/photo-1759217801409-f95619d6c1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGFmcmljYW4lMjB2aWxsYWdlJTIwaHV0c3xlbnwxfHx8fDE3NzE1NzY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      name: "Traditional Homes (Inkajijik)",
      description: "Low, rounded houses built by women using mud, sticks, grass, and cow dung",
      details: [
        "Built entirely by women of the household",
        "Mud and cow dung mixture for walls",
        "Grass thatched roof",
        "Small windows and low doorway conserve heat"
      ],
      image: "https://images.unsplash.com/photo-1759217801409-f95619d6c1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGFmcmljYW4lMjB2aWxsYWdlJTIwaHV0c3xlbnwxfHx8fDE3NzE1NzY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      name: "Communal Meeting Area",
      description: "Open space where community gathers for discussions and decisions",
      details: [
        "Shaded area under large tree",
        "Elders meet to discuss important matters",
        "Community celebrations held here",
        "Center of village social life"
      ],
      image: "https://images.unsplash.com/photo-1759217801409-f95619d6c1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGFmcmljYW4lMjB2aWxsYWdlJTIwaHV0c3xlbnwxfHx8fDE3NzE1NzY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      name: "Cooking Area",
      description: "Outdoor spaces where women prepare meals over open fires",
      details: [
        "Three-stone fireplace traditional method",
        "Communal cooking and eating",
        "Women gather to prepare food together",
        "Children learn traditional recipes"
      ],
      image: "https://images.unsplash.com/photo-1759217801409-f95619d6c1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGFmcmljYW4lMjB2aWxsYWdlJTIwaHV0c3xlbnwxfHx8fDE3NzE1NzY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 6,
      name: "Warrior's Manyatta",
      description: "Special area where young warriors live during their training period",
      details: [
        "Temporary settlement for warriors",
        "Learn hunting and fighting skills",
        "Bond with age-set members",
        "Practice traditional ceremonies"
      ],
      image: "https://images.unsplash.com/photo-1759217801409-f95619d6c1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGFmcmljYW4lMjB2aWxsYWdlJTIwaHV0c3xlbnwxfHx8fDE3NzE1NzY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const nextStop = () => {
    setCurrentStop((prev) => (prev + 1) % tourStops.length);
  };

  const prevStop = () => {
    setCurrentStop((prev) => (prev === 0 ? tourStops.length - 1 : prev - 1));
  };

  return (
    <section id="village-tour" className="py-20 px-4 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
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
            <Home className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Virtual Village Tour
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore a traditional Maasai village from the comfort of your screen
          </p>
        </motion.div>

        {/* Main Tour Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8"
        >
          <div className="relative">
            {/* Image */}
            <div className="relative h-[500px] overflow-hidden">
              <motion.div
                key={`image-${currentStop}`}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <ImageWithFallback
                  src={tourStops[currentStop].image}
                  alt={tourStops[currentStop].name}
                  className="w-full h-[500px] object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              {/* Virtual View Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsViewing(!isViewing)}
                className="absolute top-4 right-4 bg-white text-red-600 px-6 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-gray-100 transition-colors"
              >
                <Eye className="w-5 h-5" />
                {isViewing ? "Exit 360° View" : "360° View"}
              </motion.button>

              {/* Navigation Arrows */}
              <div className="absolute top-1/2 left-4 right-4 flex justify-between transform -translate-y-1/2">
                <motion.button
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevStop}
                  className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-4 rounded-full transition-colors"
                >
                  <ChevronRight className="w-8 h-8 rotate-180" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, x: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextStop}
                  className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-4 rounded-full transition-colors"
                >
                  <ChevronRight className="w-8 h-8" />
                </motion.button>
              </div>

              {/* Stop Info Overlay */}
              <motion.div
                key={`info-${currentStop}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 right-0 p-8 text-white"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm">Stop {currentStop + 1} of {tourStops.length}</span>
                </div>
                <h3 className="text-3xl md:text-4xl mb-3">{tourStops[currentStop].name}</h3>
                <p className="text-xl text-white/90">{tourStops[currentStop].description}</p>
              </motion.div>
            </div>

            {/* Details Section */}
            <div className="p-8 bg-gradient-to-br from-gray-50 to-white">
              <h4 className="text-2xl mb-4 flex items-center gap-2">
                <Move className="w-6 h-6 text-red-600" />
                Key Features
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {tourStops[currentStop].details.map((detail, index) => (
                  <motion.div
                    key={`${currentStop}-detail-${index}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="bg-red-600 rounded-full p-1 mt-1 flex-shrink-0">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tour Navigation Dots */}
        <div className="flex justify-center gap-2 mb-12">
          {tourStops.map((stop, index) => (
            <motion.button
              key={stop.id}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentStop(index)}
              className={`rounded-full transition-all ${
                currentStop === index 
                  ? "w-12 h-3 bg-red-600" 
                  : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Village Map Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-3xl mb-6 text-center">Village Layout</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {tourStops.map((stop, index) => (
              <motion.button
                key={stop.id}
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => setCurrentStop(index)}
                className={`text-left p-4 rounded-lg transition-all ${
                  currentStop === index 
                    ? "bg-red-600 text-white shadow-lg" 
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStop === index ? "bg-white text-red-600" : "bg-red-100 text-red-600"
                  }`}>
                    {index + 1}
                  </div>
                  <h4 className="text-lg">{stop.name}</h4>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 text-center"
        >
          <h3 className="text-3xl mb-4">Visit in Person!</h3>
          <p className="text-xl text-white/90 mb-6">
            Experience authentic Maasai village life with our cultural tours and homestay programs
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-red-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            Book Your Visit
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}