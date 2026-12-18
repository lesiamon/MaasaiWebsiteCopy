import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, TrendingUp, Sparkles, Award } from "lucide-react";

export function CattleCulture() {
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

  const cattleColors = [
    { color: "Black", meaning: "Strength and power", preference: "Highly valued for ceremonies" },
    { color: "Red", meaning: "Courage and vitality", preference: "Preferred by warriors" },
    { color: "White", meaning: "Purity and peace", preference: "Sacred and ceremonial" },
    { color: "Spotted", meaning: "Beauty and uniqueness", preference: "Aesthetically prized" }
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

  return (
    <section id="cattle" className="py-20 px-4 bg-gradient-to-br from-green-50 via-yellow-50 to-orange-50">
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
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1647079926511-a547a24b0e98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBjYXR0bGUlMjBoZXJkaW5nfGVufDF8fHx8MTc3MTU3NjYwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Maasai Cattle"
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

        {/* Cattle Colors and Meanings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg mb-12"
        >
          <h3 className="text-3xl mb-8 text-center">Cattle Colors & Their Significance</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {cattleColors.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div 
                  className="w-16 h-16 rounded-lg shadow-md flex-shrink-0"
                  style={{
                    background: item.color === "Spotted" 
                      ? "linear-gradient(45deg, #fff 25%, #000 25%, #000 50%, #fff 50%, #fff 75%, #000 75%)"
                      : item.color.toLowerCase()
                  }}
                ></div>
                <div>
                  <h4 className="text-xl mb-1">{item.color}</h4>
                  <p className="text-gray-600 mb-2">{item.meaning}</p>
                  <p className="text-sm text-red-600">{item.preference}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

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
          className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 md:p-12"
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
