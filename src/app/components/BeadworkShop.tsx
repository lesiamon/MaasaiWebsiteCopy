import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingCart, Star, Heart, Sparkles, Info } from "lucide-react";
import { useState } from "react";
import { SkeletonGrid, SkeletonHero, useReady } from "./ui/Skeleton";
import { toast } from "sonner";

interface BeadworkItem {
  id: number;
  name: string;
  artisan: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  description: string;
  colors: string[];
  inStock: boolean;
}

export function BeadworkShop() {
  const ready = useReady(500);
  const [cart, setCart] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedItem, setSelectedItem] = useState<BeadworkItem | null>(null);

  const beadworkItems: BeadworkItem[] = [
    {
      id: 1,
      name: "Maasai Warrior Necklace",
      artisan: "Mama Nasieku",
      price: 11699,
      originalPrice: 15600,
      image: "https://images.unsplash.com/photo-1611853904829-6d0f4034ce2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBiZWFkZWQlMjBuZWNrbGFjZSUyMGpld2Vscnl8ZW58MXx8fHwxNzcxNDg4MTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5.0,
      reviews: 87,
      category: "Necklaces",
      description: "Handcrafted traditional warrior necklace with vibrant red and white beads",
      colors: ["Red", "White", "Blue"],
      inStock: true
    },
    {
      id: 2,
      name: "Colorful Beaded Bracelet Set",
      artisan: "Mama Lydia",
      price: 5979,
      image: "https://images.unsplash.com/photo-1585532280453-56497fa88bbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBiZWFkZWQlMjBicmFjZWxldCUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTQ4ODE5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.9,
      reviews: 134,
      category: "Bracelets",
      description: "Set of 3 colorful beaded bracelets perfect for any occasion",
      colors: ["Red", "Yellow", "Green", "Blue", "Orange"],
      inStock: true
    },
    {
      id: 3,
      name: "Traditional Beaded Earrings",
      artisan: "Mama Nolana",
      price: 3599,
      originalPrice: 4999,
      image: "https://images.unsplash.com/photo-1606094092594-93c09d76b721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBiZWFkZWQlMjBlYXJyaW5ncyUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTQ4ODE5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.8,
      reviews: 96,
      category: "Earrings",
      description: "Elegant circular beaded earrings with intricate patterns",
      colors: ["Red", "Black", "White"],
      inStock: true
    },
    {
      id: 4,
      name: "Beaded Headband Crown",
      artisan: "Mama Kinyua",
      price: 6599,
      image: "https://images.unsplash.com/photo-1528275286191-fa6d2ec8298e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhZHdvcmslMjBoZWFkYmFuZHxlbnwxfHx8fDE3NzE0ODgxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5.0,
      reviews: 52,
      category: "Headpieces",
      description: "Stunning beaded headband worn during special ceremonies",
      colors: ["Gold", "Red", "Green"],
      inStock: false
    },
    {
      id: 5,
      name: "Ceremonial Collar Necklace",
      artisan: "Mama Senkenoi",
      price: 14999,
      originalPrice: 19999,
      image: "https://images.unsplash.com/photo-1583833580331-f922b2f765a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBiZWFkZWQlMjBjb2xsYXIlMjBhZnJpY2FuJTIwamV3ZWxyeXxlbnwxfHx8fDE3NzE0ODgxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5.0,
      reviews: 145,
      category: "Necklaces",
      description: "Magnificent multi-layered collar worn during important ceremonies",
      colors: ["Red", "Orange", "Yellow", "Blue", "White"],
      inStock: true
    },
    {
      id: 6,
      name: "Rainbow Beaded Anklet",
      artisan: "Mama Parmuat",
      price: 3899,
      image: "https://images.unsplash.com/photo-1760726744405-b955b568ba3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFmcmljYW4lMjBiZWFkcyUyMGNyYWZ0fGVufDF8fHx8MTc3MTQ4ODE5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.7,
      reviews: 78,
      category: "Anklets",
      description: "Vibrant multi-colored anklet with traditional patterns",
      colors: ["Rainbow"],
      inStock: true
    },
    {
      id: 7,
      name: "Warrior Belt Beadwork",
      artisan: "Mama Tipis",
      price: 12599,
      image: "https://images.unsplash.com/photo-1611853904829-6d0f4034ce2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBiZWFkZWQlMjBuZWNrbGFjZSUyMGpld2Vscnl8ZW58MXx8fHwxNzcxNDg4MTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.9,
      reviews: 63,
      category: "Belts",
      description: "Intricately beaded ceremonial belt with leather backing",
      colors: ["Red", "Black", "White"],
      inStock: true
    },
    {
      id: 8,
      name: "Beaded Choker Necklace",
      artisan: "Mama Namunyak",
      price: 5599,
      originalPrice: 7599,
      image: "https://images.unsplash.com/photo-1585532280453-56497fa88bbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBiZWFkZWQlMjBicmFjZWxldCUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTQ4ODE5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.8,
      reviews: 112,
      category: "Necklaces",
      description: "Elegant close-fitting beaded choker with geometric designs",
      colors: ["Turquoise", "Red", "Black"],
      inStock: true
    },
    {
      id: 9,
      name: "Circular Drop Earrings",
      artisan: "Mama Kitok",
      price: 4299,
      image: "https://images.unsplash.com/photo-1606094092594-93c09d76b721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBiZWFkZWQlMjBlYXJyaW5ncyUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3MTQ4ODE5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.9,
      reviews: 89,
      category: "Earrings",
      description: "Large circular beaded earrings with traditional Maasai patterns",
      colors: ["Orange", "Yellow", "Red"],
      inStock: true
    }
  ];

  const categories = ["All", ...Array.from(new Set(beadworkItems.map(item => item.category)))];

  const filteredItems = selectedCategory === "All" 
    ? beadworkItems 
    : beadworkItems.filter(item => item.category === selectedCategory);

  const addToCart = (itemId: number, itemName: string) => {
    if (!cart.includes(itemId)) {
      setCart([...cart, itemId]);
      toast.success(`"${itemName}" added to cart!`);
    } else {
      toast.info("Already in cart");
    }
  };

  const toggleFavorite = (itemId: number) => {
    if (favorites.includes(itemId)) {
      setFavorites(favorites.filter(id => id !== itemId));
      toast.info("Removed from favorites");
    } else {
      setFavorites([...favorites, itemId]);
      toast.success("Added to favorites!");
    }
  };

  return (
    <section id="beadwork" className="py-20 px-4 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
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
            className="inline-block mb-4"
          >
            <Sparkles className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Authentic Maasai Beadwork
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each piece is handcrafted by skilled Maasai artisans using traditional techniques passed down through generations
          </p>
        </motion.div>

        {/* Featured Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 mb-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl mb-2">Every Purchase Empowers Women Artisans</h3>
          <p className="text-white/90">100% of profits go directly to Maasai women's cooperatives</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedCategory === category
                  ? "bg-red-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100 shadow"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Cart Indicator */}
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed top-20 right-4 bg-red-600 text-white px-6 py-3 rounded-full shadow-2xl z-40 flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
          </motion.div>
        )}

        {/* Beadwork Grid */}
        {!ready ? (
          <SkeletonGrid count={6} />
        ) : (
          <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group relative"
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Favorite Button */}
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(item.id)
                        ? "fill-red-600 text-red-600"
                        : "text-gray-400"
                    }`}
                  />
                </motion.button>

                {/* Sale Badge */}
                {item.originalPrice && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm shadow-lg">
                    Sale
                  </div>
                )}

                {/* Stock Status */}
                {!item.inStock && (
                  <div className="absolute top-14 left-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm shadow-lg">
                    Out of Stock
                  </div>
                )}

                {/* Quick View Button */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedItem(item)}
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-red-600 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2"
                >
                  <Info className="w-4 h-4" />
                  Quick View
                </motion.button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-red-600 bg-red-50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                </div>

                <h3 className="text-xl mb-1 line-clamp-1">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-3">Crafted by {item.artisan}</p>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{item.description}</p>

                {/* Colors */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-gray-500">Colors:</span>
                  <div className="flex gap-1">
                    {item.colors.slice(0, 4).map((color, i) => (
                      <div
                        key={i}
                        className="w-4 h-4 rounded-full border-2 border-white shadow"
                        style={
                          color.toLowerCase() === 'rainbow'
                            ? { backgroundImage: 'linear-gradient(to right, red, orange, yellow, green, blue, purple)' }
                            : { backgroundColor: color.toLowerCase() }
                        }
                        title={color}
                      ></div>
                    ))}
                    {item.colors.length > 4 && (
                      <span className="text-xs text-gray-500">+{item.colors.length - 4}</span>
                    )}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(item.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {item.rating} ({item.reviews})
                  </span>
                </div>

                {/* Price and Add to Cart */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl text-red-600">KSH {item.price.toLocaleString()}</div>
                    {item.originalPrice && (
                      <div className="text-sm text-gray-400 line-through">
                        KSH {item.originalPrice.toLocaleString()}
                      </div>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addToCart(item.id, item.name)}
                    disabled={cart.includes(item.id) || !item.inStock}
                    className={`px-6 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                      cart.includes(item.id) || !item.inStock
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : "bg-red-600 text-white hover:bg-red-700"
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {!item.inStock ? "Unavailable" : cart.includes(item.id) ? "Added" : "Add"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Sparkles className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <p className="text-xl text-gray-600">No items found in this category</p>
          </motion.div>
        )}
          </>
        )}

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <Sparkles className="w-8 h-8 text-red-600 mx-auto mb-3" />
            <h4 className="text-lg mb-2">Handcrafted Quality</h4>
            <p className="text-sm text-gray-600">Each piece is uniquely made with care and tradition</p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <Heart className="w-8 h-8 text-red-600 mx-auto mb-3" />
            <h4 className="text-lg mb-2">Fair Trade Certified</h4>
            <p className="text-sm text-gray-600">Artisans receive fair compensation for their work</p>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <Star className="w-8 h-8 text-red-600 mx-auto mb-3" />
            <h4 className="text-lg mb-2">Authentic Materials</h4>
            <p className="text-sm text-gray-600">Traditional beads and techniques used in every piece</p>
          </div>
        </motion.div>
      </div>

      {/* Quick View Modal */}
      {selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <ImageWithFallback
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div>
                <h3 className="text-2xl mb-2">{selectedItem.name}</h3>
                <p className="text-gray-600 mb-4">by {selectedItem.artisan}</p>
                <p className="text-gray-700 mb-4">{selectedItem.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedItem.colors.map((color, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                      {color}
                    </span>
                  ))}
                </div>
                <div className="text-3xl text-red-600 mb-4">KSH {selectedItem.price.toLocaleString()}</div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}