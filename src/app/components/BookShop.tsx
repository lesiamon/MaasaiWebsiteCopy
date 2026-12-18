import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingCart, Star, BookOpen, Heart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  description: string;
}

export function BookShop() {
  const [cart, setCart] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<number[]>([]);

  const books: Book[] = [
    {
      id: 1,
      title: "Maasai: A Journey Through Time",
      author: "Joseph Ole Simel",
      price: 3899,
      originalPrice: 5199,
      image: "https://images.unsplash.com/photo-1674469772554-2efcf79b2a6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXIlMjBhZnJpY2ElMjBjdWx0dXJlfGVufDF8fHx8MTc3MTQzMTYyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.8,
      reviews: 124,
      category: "History",
      description: "An in-depth exploration of Maasai history and traditions"
    },
    {
      id: 2,
      title: "The Art of Maasai Beadwork",
      author: "Naomi Kipury",
      price: 4549,
      image: "https://images.unsplash.com/photo-1664693592545-6d0a1c27ef68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBib29rfGVufDF8fHx8MTc3MTQzMTYzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.9,
      reviews: 89,
      category: "Art & Culture",
      description: "Discover the intricate beauty of traditional Maasai jewelry"
    },
    {
      id: 3,
      title: "Warriors of the Savanna",
      author: "David Peterson",
      price: 3639,
      originalPrice: 4679,
      image: "https://images.unsplash.com/photo-1769650796017-a00e05977ac9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGJvb2slMjBhZnJpY2FufGVufDF8fHx8MTc3MTQzMTYzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.7,
      reviews: 156,
      category: "Photography",
      description: "Stunning photographic journey through Maasai lands"
    },
    {
      id: 4,
      title: "Maasai Wisdom: Life Lessons",
      author: "Elder Ole Sankale",
      price: 3249,
      image: "https://images.unsplash.com/photo-1566314748815-2ff5db8edf2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBib29rcyUyMGxpYnJhcnl8ZW58MXx8fHwxNzcxNDA0MDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5.0,
      reviews: 203,
      category: "Philosophy",
      description: "Traditional wisdom and teachings from Maasai elders"
    },
    {
      id: 5,
      title: "Maasai Language Guide",
      author: "Dr. Sarah Kimani",
      price: 2599,
      image: "https://images.unsplash.com/photo-1674469772554-2efcf79b2a6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXIlMjBhZnJpY2ElMjBjdWx0dXJlfGVufDF8fHx8MTc3MTQzMTYyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.6,
      reviews: 67,
      category: "Education",
      description: "Learn the beautiful Maa language with this comprehensive guide"
    },
    {
      id: 6,
      title: "Living with Lions",
      author: "Jonathan Kashu",
      price: 4289,
      originalPrice: 5589,
      image: "https://images.unsplash.com/photo-1664693592545-6d0a1c27ef68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBib29rfGVufDF8fHx8MTc3MTQzMTYzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.8,
      reviews: 142,
      category: "Nature",
      description: "The relationship between Maasai people and wildlife"
    }
  ];

  const categories = ["All", ...Array.from(new Set(books.map(book => book.category)))];

  const filteredBooks = selectedCategory === "All" 
    ? books 
    : books.filter(book => book.category === selectedCategory);

  const addToCart = (bookId: number, bookTitle: string) => {
    if (!cart.includes(bookId)) {
      setCart([...cart, bookId]);
      toast.success(`"${bookTitle}" added to cart!`);
    } else {
      toast.info("Already in cart");
    }
  };

  const toggleFavorite = (bookId: number) => {
    if (favorites.includes(bookId)) {
      setFavorites(favorites.filter(id => id !== bookId));
      toast.info("Removed from favorites");
    } else {
      setFavorites([...favorites, bookId]);
      toast.success("Added to favorites!");
    }
  };

  return (
    <section id="books" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Book Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our curated selection of books about Maasai culture, history, and traditions
          </p>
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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-20 right-4 bg-red-600 text-white px-6 py-3 rounded-full shadow-2xl z-40 flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
          </motion.div>
        )}

        {/* Books Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group"
            >
              <div className="relative h-72 overflow-hidden">
                <ImageWithFallback
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Favorite Button */}
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleFavorite(book.id)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(book.id)
                        ? "fill-red-600 text-red-600"
                        : "text-gray-400"
                    }`}
                  />
                </motion.button>

                {/* Sale Badge */}
                {book.originalPrice && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm shadow-lg">
                    Sale
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-red-600">{book.category}</span>
                </div>

                <h3 className="text-xl mb-2 line-clamp-1">{book.title}</h3>
                <p className="text-gray-600 mb-2">by {book.author}</p>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{book.description}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(book.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {book.rating} ({book.reviews})
                  </span>
                </div>

                {/* Price and Add to Cart */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl text-red-600">KSH {book.price.toLocaleString()}</div>
                    {book.originalPrice && (
                      <div className="text-sm text-gray-400 line-through">
                        KSH {book.originalPrice.toLocaleString()}
                      </div>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addToCart(book.id, book.title)}
                    disabled={cart.includes(book.id)}
                    className={`px-6 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                      cart.includes(book.id)
                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                        : "bg-red-600 text-white hover:bg-red-700"
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {cart.includes(book.id) ? "Added" : "Add"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <BookOpen className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <p className="text-xl text-gray-600">No books found in this category</p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-3xl mb-4">All Proceeds Support Maasai Communities</h3>
          <p className="text-xl mb-6 text-white/90">
            Every book purchase directly contributes to education and cultural preservation programs
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-red-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            Learn More About Our Mission
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}