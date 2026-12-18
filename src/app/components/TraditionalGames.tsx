import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Trophy, Users, Target, Zap } from "lucide-react";

export function TraditionalGames() {
  const games = [
    {
      name: "Adumu (Jumping Dance)",
      description: "Competitive jumping dance where warriors display their strength and agility",
      players: "Young warriors (Moran)",
      rules: [
        "Warriors form a circle and take turns jumping",
        "Must keep body straight and land in same spot",
        "Height and form determine the winner",
        "Accompanied by rhythmic chanting"
      ],
      significance: "Displays warrior prowess and attracts potential marriage partners",
      icon: Zap
    },
    {
      name: "Enkeshui (Spear Throwing)",
      description: "Traditional hunting and combat skill competition",
      players: "Warriors and boys in training",
      rules: [
        "Throw spear at moving or stationary target",
        "Accuracy and distance matter",
        "Must demonstrate proper throwing technique",
        "Competition held during ceremonies"
      ],
      significance: "Essential skill for protecting cattle and hunting",
      icon: Target
    },
    {
      name: "Rungu Throwing",
      description: "Wooden throwing club competition testing precision",
      players: "All ages, primarily young men",
      rules: [
        "Throw rungu (wooden club) at target",
        "Points for accuracy and technique",
        "Can be thrown at ground targets or aerial",
        "Training begins in childhood"
      ],
      significance: "Practical skill for herding and defense",
      icon: Target
    },
    {
      name: "Wrestling (Olturoto)",
      description: "Traditional wrestling matches between warriors",
      players: "Young warriors of same age-set",
      rules: [
        "No striking allowed, only grappling",
        "Winner brings opponent to ground",
        "Matches overseen by elders",
        "Shows strength and technique"
      ],
      significance: "Builds warrior bonds and demonstrates physical prowess",
      icon: Users
    },
    {
      name: "Cattle Counting Game",
      description: "Memory and mathematics game for herders",
      players: "Children and young herders",
      rules: [
        "Memorize and count cattle by color patterns",
        "Identify individual cattle in large herds",
        "Quick recall competitions",
        "Practical training for herding"
      ],
      significance: "Develops essential herding skills from young age",
      icon: Trophy
    },
    {
      name: "Stone Throwing Contest",
      description: "Distance and accuracy competition with stones",
      players: "Children and adolescents",
      rules: [
        "Throw stones at targets or for distance",
        "Develops hand-eye coordination",
        "Team or individual competition",
        "Part of daily play and training"
      ],
      significance: "Hunting preparation and predator defense skill",
      icon: Target
    }
  ];

  return (
    <section id="games" className="py-20 px-4 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <Trophy className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Traditional Maasai Games & Sports
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Games that build strength, skill, and community bonds while preserving warrior traditions
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-96 rounded-2xl overflow-hidden mb-12 shadow-2xl"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1740986188963-f99c42d5bad4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBwbGF5aW5nJTIwZ2FtZXN8ZW58MXx8fHwxNzcxNTc2NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Traditional Games"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-8 left-8 text-white"
          >
            <h3 className="text-3xl md:text-4xl mb-2">Play is Training</h3>
            <p className="text-xl text-white/90">Every game teaches essential life skills</p>
          </motion.div>
        </motion.div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {games.map((game, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="bg-red-100 p-4 rounded-full flex-shrink-0"
                  >
                    <game.icon className="w-8 h-8 text-red-600" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-2xl mb-2">{game.name}</h3>
                    <p className="text-gray-600 mb-3">{game.description}</p>
                    <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-1 rounded-full w-fit">
                      <Users className="w-4 h-4" />
                      {game.players}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm uppercase text-gray-500 mb-2">How to Play</h4>
                  <ul className="space-y-2">
                    {game.rules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="bg-red-600 rounded-full p-1 mt-1 flex-shrink-0">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                        <span className="text-gray-700">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <h4 className="text-sm uppercase text-orange-600 mb-1">Cultural Significance</h4>
                  <p className="text-gray-700">{game.significance}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modern Integration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white rounded-xl p-8">
            <Trophy className="w-12 h-12 mb-4" />
            <h3 className="text-2xl mb-4">Traditional Meets Modern</h3>
            <p className="text-white/90 mb-4">
              Many Maasai excel in modern athletics, particularly long-distance running. 
              The endurance built from herding cattle and traditional games translates 
              perfectly to track and field.
            </p>
            <p className="text-white/90">
              Several Olympic champions have Maasai heritage, proving the effectiveness 
              of traditional training methods.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <Users className="w-12 h-12 text-red-600 mb-4" />
            <h3 className="text-2xl mb-4">Community and Competition</h3>
            <p className="text-gray-700 mb-4">
              Games bring communities together, especially during ceremonies and festivals. 
              They teach respect, fair play, and the importance of preparation.
            </p>
            <p className="text-gray-700">
              Children learn through observation and participation, with elders passing 
              down techniques and traditions through generations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
