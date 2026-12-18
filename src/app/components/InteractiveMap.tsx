import { motion } from "motion/react";
import { MapPin, Info } from "lucide-react";
import { useState } from "react";

export function InteractiveMap() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const regions = [
    {
      name: "Kajiado",
      country: "Kenya",
      description: "One of the largest Maasai populations in Kenya",
      position: { top: "45%", left: "60%" }
    },
    {
      name: "Narok",
      country: "Kenya",
      description: "Home to the Maasai Mara National Reserve",
      position: { top: "40%", left: "55%" }
    },
    {
      name: "Arusha",
      country: "Tanzania",
      description: "Gateway to Serengeti and Ngorongoro",
      position: { top: "55%", left: "58%" }
    },
    {
      name: "Manyara",
      country: "Tanzania",
      description: "Traditional Maasai settlements near Lake Manyara",
      position: { top: "60%", left: "62%" }
    }
  ];

  return (
    <section className="py-20 px-4 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center mb-16"
        >
          Where We Live
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative bg-gradient-to-br from-teal-900 to-emerald-900 rounded-2xl p-8 h-96 overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              {/* Decorative background pattern */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-white rounded-full"></div>
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border-2 border-white rounded-full"></div>
            </div>
            
            {regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                style={{
                  position: "absolute",
                  top: region.position.top,
                  left: region.position.left
                }}
              >
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedRegion(region.name)}
                  className="relative"
                >
                  <MapPin className={`w-8 h-8 ${selectedRegion === region.name ? 'text-yellow-400' : 'text-red-400'} drop-shadow-lg cursor-pointer transition-colors`} />
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-xs bg-black/70 px-2 py-1 rounded">
                    {region.name}
                  </div>
                </motion.button>
              </motion.div>
            ))}
          </div>
          
          <div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              {selectedRegion ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={selectedRegion}
                >
                  {regions.find(r => r.name === selectedRegion) && (
                    <>
                      <div className="flex items-center gap-2 mb-4">
                        <Info className="w-6 h-6 text-red-400" />
                        <h3 className="text-2xl">{selectedRegion}</h3>
                      </div>
                      <p className="text-gray-300 mb-2">
                        <span className="text-red-400">Country:</span> {regions.find(r => r.name === selectedRegion)?.country}
                      </p>
                      <p className="text-gray-300">
                        {regions.find(r => r.name === selectedRegion)?.description}
                      </p>
                    </>
                  )}
                </motion.div>
              ) : (
                <div className="text-center text-gray-400">
                  <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Click on a location to learn more</p>
                </div>
              )}
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl text-red-400 mb-1">Kenya</div>
                <div className="text-sm text-gray-300">Primary Region</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="text-3xl text-red-400 mb-1">Tanzania</div>
                <div className="text-sm text-gray-300">Secondary Region</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
