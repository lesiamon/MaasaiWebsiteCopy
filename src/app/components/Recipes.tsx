import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChefHat, Clock, Users, Flame, Heart } from "lucide-react";
import { useState } from "react";

interface Recipe {
  id: number;
  name: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: string[];
  instructions: string[];
  culturalNote: string;
  tips: string[];
}

export function Recipes() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const recipes: Recipe[] = [
    {
      id: 1,
      name: "Ugali (Maize Porridge)",
      description: "The staple food of Maasai and East African cuisine—a simple yet satisfying cornmeal dish",
      prepTime: "5 mins",
      cookTime: "20 mins",
      servings: 4,
      difficulty: "Easy",
      ingredients: [
        "4 cups water",
        "2 cups white cornmeal (maize flour)",
        "1 tsp salt",
        "Extra water for adjusting consistency"
      ],
      instructions: [
        "Bring 4 cups of water to a boil in a heavy-bottomed pot",
        "Add salt to the boiling water",
        "Gradually add cornmeal while stirring constantly with a wooden spoon",
        "Reduce heat to low and continue stirring vigorously to prevent lumps",
        "As mixture thickens, it will become harder to stir—this is normal",
        "Cook for 15-20 minutes, stirring frequently, until mixture pulls away from pot sides",
        "Shape into a mound on a serving plate",
        "Serve hot with stew, vegetables, or milk"
      ],
      culturalNote: "Ugali is eaten with the hands. Break off a piece, roll it into a ball, make an indentation with your thumb, and use it to scoop up accompanying dishes.",
      tips: [
        "Use a strong wooden spoon—stirring ugali requires effort!",
        "The consistency should be firm but not dry",
        "Leftover ugali can be sliced and fried for breakfast"
      ]
    },
    {
      id: 2,
      name: "Mursik (Fermented Milk)",
      description: "Traditional fermented milk stored in special gourds, flavored with charcoal from specific trees",
      prepTime: "15 mins (+ 3-5 days fermentation)",
      cookTime: "0 mins",
      servings: 8,
      difficulty: "Medium",
      ingredients: [
        "2 liters fresh cow's milk",
        "Small piece of charcoal from acacia or croton tree",
        "Traditional gourd (or glass container)",
        "Previous batch of mursik as starter (optional)"
      ],
      instructions: [
        "Clean and prepare the gourd by smoking it with burning acacia wood",
        "Add a small piece of charred wood from specific trees to the gourd",
        "Pour fresh milk into the prepared gourd",
        "Add a small amount of previous mursik batch if available (acts as starter)",
        "Cover and leave at room temperature for 3-5 days",
        "Shake the gourd daily to mix",
        "Milk will ferment and thicken, developing a slightly sour taste",
        "Ready when thick and tangy—store in cool place"
      ],
      culturalNote: "Mursik is highly nutritious and prized in Maasai culture. The charcoal adds unique flavor and has antimicrobial properties. Traditionally served in special gourds during ceremonies.",
      tips: [
        "The type of wood used affects the flavor significantly",
        "Fermentation time varies with temperature—warmer weather speeds it up",
        "Traditional gourds add authentic flavor but glass jars work too"
      ]
    },
    {
      id: 3,
      name: "Maasai Goat Stew (Nyama Choma Style)",
      description: "Hearty traditional goat meat stew, slow-cooked with aromatic spices",
      prepTime: "20 mins",
      cookTime: "2 hours",
      servings: 6,
      difficulty: "Medium",
      ingredients: [
        "2 lbs goat meat, cut into chunks",
        "3 large onions, chopped",
        "4 tomatoes, diced",
        "4 cloves garlic, minced",
        "1-inch piece fresh ginger, grated",
        "2 green chilies, chopped",
        "1 tsp cumin",
        "1 tsp coriander",
        "Salt and pepper to taste",
        "4 cups water or stock",
        "Fresh cilantro for garnish"
      ],
      instructions: [
        "Heat a large pot over medium-high heat (traditionally done over open fire)",
        "Brown goat meat in batches until seared on all sides",
        "Remove meat and set aside",
        "Sauté onions until golden brown",
        "Add garlic, ginger, and chilies—cook for 2 minutes",
        "Add tomatoes and cook until soft and broken down",
        "Return meat to pot with spices",
        "Add water or stock to cover meat",
        "Bring to boil, then reduce to simmer",
        "Cover and cook for 1.5-2 hours until meat is tender",
        "Adjust seasoning and garnish with cilantro"
      ],
      culturalNote: "Meat is reserved for special occasions and ceremonies in traditional Maasai life. The communal preparation and eating of meat strengthens social bonds.",
      tips: [
        "Goat meat can be substituted with beef or lamb",
        "Cooking over charcoal or wood fire adds authentic smoky flavor",
        "Serve with ugali and kachumbari (tomato salad)"
      ]
    },
    {
      id: 4,
      name: "Kachumbari (Fresh Tomato Salad)",
      description: "Refreshing East African tomato and onion salad—perfect accompaniment to grilled meats",
      prepTime: "15 mins",
      cookTime: "0 mins",
      servings: 4,
      difficulty: "Easy",
      ingredients: [
        "4 large tomatoes, diced",
        "2 red onions, finely chopped",
        "2 green chilies, minced",
        "Juice of 2 lemons or limes",
        "Fresh cilantro, chopped",
        "Salt to taste",
        "1 avocado, diced (optional)"
      ],
      instructions: [
        "Dice tomatoes into small, uniform pieces",
        "Finely chop onions and rinse in cold water to reduce sharpness",
        "Mince chilies (remove seeds for less heat)",
        "Combine tomatoes, onions, and chilies in a bowl",
        "Add lemon or lime juice",
        "Season with salt",
        "Toss in chopped cilantro",
        "Add diced avocado just before serving if using",
        "Let sit for 10 minutes to let flavors meld",
        "Serve at room temperature"
      ],
      culturalNote: "While not traditionally Maasai, kachumbari has become a beloved side dish throughout East Africa, often served with nyama choma (grilled meat).",
      tips: [
        "Use ripe but firm tomatoes",
        "Adjust chili heat to your preference",
        "Best served fresh—don't make too far in advance"
      ]
    },
    {
      id: 5,
      name: "Traditional Honey Drink",
      description: "Sweet and energizing drink made from wild honey collected by Maasai",
      prepTime: "5 mins",
      cookTime: "0 mins",
      servings: 2,
      difficulty: "Easy",
      ingredients: [
        "2 cups warm water",
        "3-4 tbsp raw honey (preferably wild honey)",
        "Juice of 1 lemon",
        "Optional: small piece of ginger"
      ],
      instructions: [
        "Warm water to comfortable drinking temperature (not boiling)",
        "Add honey and stir until completely dissolved",
        "Add lemon juice",
        "If using ginger, grate a small amount into the drink",
        "Stir well and serve immediately",
        "Can be served warm or cooled with ice"
      ],
      culturalNote: "Honey is highly valued in Maasai culture, collected from wild bees in the forest. Honey hunting is a skilled practice, and honey is used in ceremonies, medicine, and as a special treat.",
      tips: [
        "Wild honey has more intense flavor than commercial honey",
        "Honey should not be boiled as it loses beneficial properties",
        "This drink is energizing and traditionally given to warriors"
      ]
    },
    {
      id: 6,
      name: "Roasted Maize (Mahindi Choma)",
      description: "Simple street food favorite—whole corn roasted over open flames",
      prepTime: "5 mins",
      cookTime: "15 mins",
      servings: 4,
      difficulty: "Easy",
      ingredients: [
        "4 fresh corn cobs with husks",
        "Butter or oil for basting",
        "Salt",
        "Lemon wedges",
        "Optional: chili powder"
      ],
      instructions: [
        "Soak corn in water for 10 minutes (prevents burning)",
        "Pull back husks but don't remove—they protect the corn",
        "Remove silk threads",
        "Pull husks back over corn",
        "Prepare hot charcoal or open fire",
        "Place corn on grill, turning frequently",
        "Roast for 12-15 minutes until charred and tender",
        "Remove husks and brush with butter",
        "Sprinkle with salt and squeeze lemon over",
        "Add chili powder if desired"
      ],
      culturalNote: "Roasted maize is a popular snack throughout East Africa, often sold by street vendors. For Maasai, maize has become an important supplement to the traditional diet.",
      tips: [
        "Don't remove husks completely—they steam the corn",
        "Turn frequently for even cooking",
        "Can also be cooked on gas grill or in oven"
      ]
    }
  ];

  return (
    <section id="recipes" className="py-20 px-4 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <ChefHat className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Traditional Recipes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Authentic Maasai and East African recipes—bring these flavors into your kitchen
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
            src="https://images.unsplash.com/photo-1760907949894-b66d728e0a8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY29va2luZyUyMHRyYWRpdGlvbmFsJTIwZm9vZHxlbnwxfHx8fDE3NzE1NzY2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Traditional Cooking"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-8 left-8 text-white"
          >
            <h3 className="text-3xl md:text-4xl mb-2">Taste of Tradition</h3>
            <p className="text-xl text-white/90">Recipes passed down through generations</p>
          </motion.div>
        </motion.div>

        {/* Recipes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedRecipe(recipe)}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="bg-red-100 p-3 rounded-lg"
                  >
                    <Flame className="w-8 h-8 text-red-600" />
                  </motion.div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    recipe.difficulty === "Easy" 
                      ? "bg-green-100 text-green-600"
                      : recipe.difficulty === "Medium"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {recipe.difficulty}
                  </span>
                </div>

                <h3 className="text-2xl mb-2">{recipe.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{recipe.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{recipe.prepTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Flame className="w-4 h-4 text-gray-400" />
                    <span>{recipe.cookTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{recipe.servings} servings</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ChefHat className="w-5 h-5" />
                  View Full Recipe
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 text-center"
        >
          <Heart className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-3xl mb-4">Food Brings Us Together</h3>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            In Maasai culture, preparing and sharing food is a communal activity that strengthens bonds 
            and passes wisdom from one generation to the next.
          </p>
        </motion.div>
      </div>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedRecipe(null)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-3xl w-full my-8 p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl md:text-4xl mb-2">{selectedRecipe.name}</h2>
                <p className="text-gray-600">{selectedRecipe.description}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={() => setSelectedRecipe(null)}
                className="text-gray-400 hover:text-gray-600 text-3xl ml-4"
              >
                ×
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 rounded-lg p-4 text-center">
                <Clock className="w-6 h-6 text-red-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Prep</p>
                <p className="text-lg">{selectedRecipe.prepTime}</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <Flame className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Cook</p>
                <p className="text-lg">{selectedRecipe.cookTime}</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 text-center">
                <Users className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Serves</p>
                <p className="text-lg">{selectedRecipe.servings}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-2xl mb-4">Ingredients</h3>
              <ul className="space-y-2">
                {selectedRecipe.ingredients.map((ingredient, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="bg-red-600 rounded-full p-1 mt-1 flex-shrink-0">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-2xl mb-4">Instructions</h3>
              <ol className="space-y-3">
                {selectedRecipe.instructions.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                      {i + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <h4 className="text-lg mb-2 flex items-center gap-2">
                <Heart className="w-5 h-5 text-blue-600" />
                Cultural Note
              </h4>
              <p className="text-gray-700">{selectedRecipe.culturalNote}</p>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h4 className="text-lg mb-3">Tips for Success</h4>
              <ul className="space-y-2">
                {selectedRecipe.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700">
                    <div className="bg-green-600 rounded-full p-1 mt-1 flex-shrink-0">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
