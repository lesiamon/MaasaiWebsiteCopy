import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Camera, Upload, Award, Heart, Eye, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Photo {
  id: number;
  title: string;
  photographer: string;
  location: string;
  votes: number;
  views: number;
  image: string;
  description: string;
  category: string;
}

export function PhotoContest() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [votedPhotos, setVotedPhotos] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const photos: Photo[] = [
    {
      id: 1,
      title: "Warrior at Sunset",
      photographer: "Sarah Thompson",
      location: "Maasai Mara, Kenya",
      votes: 342,
      views: 1250,
      image: "https://images.unsplash.com/photo-1648079107818-933f1635b08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcGhvdG9ncmFwaHklMjBzYWZhcml8ZW58MXx8fHwxNzcxNTc2NjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "A young Maasai warrior silhouetted against the golden savanna sunset",
      category: "Portrait"
    },
    {
      id: 2,
      title: "Beadwork Beauty",
      photographer: "James Kamau",
      location: "Amboseli, Kenya",
      votes: 289,
      views: 980,
      image: "https://images.unsplash.com/photo-1759767119537-3ea0e5ff75de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMHNhdmFubmElMjBsYW5kc2NhcGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Close-up of intricate traditional Maasai beadwork",
      category: "Culture"
    },
    {
      id: 3,
      title: "Cattle Drive",
      photographer: "Maria Santos",
      location: "Northern Tanzania",
      votes: 256,
      views: 875,
      image: "https://images.unsplash.com/photo-1648079107818-933f1635b08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcGhvdG9ncmFwaHklMjBzYWZhcml8ZW58MXx8fHwxNzcxNTc2NjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Maasai herders guiding their cattle across the vast plains",
      category: "Lifestyle"
    },
    {
      id: 4,
      title: "Village Life",
      photographer: "David Omondi",
      location: "Kajiado, Kenya",
      votes: 423,
      views: 1540,
      image: "https://images.unsplash.com/photo-1759767119537-3ea0e5ff75de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMHNhdmFubmElMjBsYW5kc2NhcGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Traditional Maasai village with Mount Kilimanjaro in background",
      category: "Landscape"
    },
    {
      id: 5,
      title: "Mother and Child",
      photographer: "Lisa Chen",
      location: "Ngorongoro, Tanzania",
      votes: 512,
      views: 1920,
      image: "https://images.unsplash.com/photo-1648079107818-933f1635b08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcGhvdG9ncmFwaHklMjBzYWZhcml8ZW58MXx8fHwxNzcxNTc2NjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Tender moment between Maasai mother and her baby",
      category: "Portrait"
    },
    {
      id: 6,
      title: "Jumping Dance",
      photographer: "Alex Kimani",
      location: "Maasai Mara, Kenya",
      votes: 387,
      views: 1340,
      image: "https://images.unsplash.com/photo-1759767119537-3ea0e5ff75de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMHNhdmFubmElMjBsYW5kc2NhcGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Warriors performing the traditional Adumu jumping dance",
      category: "Culture"
    },
    {
      id: 7,
      title: "Golden Hour",
      photographer: "Emma Wilson",
      location: "Serengeti, Tanzania",
      votes: 298,
      views: 1050,
      image: "https://images.unsplash.com/photo-1648079107818-933f1635b08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcGhvdG9ncmFwaHklMjBzYWZhcml8ZW58MXx8fHwxNzcxNTc2NjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Maasai herder walking through golden grasslands at dusk",
      category: "Landscape"
    },
    {
      id: 8,
      title: "Elder Wisdom",
      photographer: "Michael Ndungu",
      location: "Laikipia, Kenya",
      votes: 445,
      views: 1650,
      image: "https://images.unsplash.com/photo-1759767119537-3ea0e5ff75de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZW55YSUyMHNhdmFubmElMjBsYW5kc2NhcGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Portrait of a Maasai elder sharing stories with children",
      category: "Portrait"
    },
    {
      id: 9,
      title: "Sunrise Ceremony",
      photographer: "Rachel Kimutai",
      location: "Loita Hills, Kenya",
      votes: 356,
      views: 1180,
      image: "https://images.unsplash.com/photo-1648079107818-933f1635b08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcGhvdG9ncmFwaHklMjBzYWZhcml8ZW58MXx8fHwxNzcxNTc2NjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Traditional ceremony taking place at dawn",
      category: "Culture"
    }
  ];

  const categories = ["All", ...Array.from(new Set(photos.map(p => p.category)))];

  const filteredPhotos = selectedCategory === "All" 
    ? photos 
    : photos.filter(p => p.category === selectedCategory);

  const sortedPhotos = [...filteredPhotos].sort((a, b) => b.votes - a.votes);

  const handleVote = (photoId: number) => {
    if (!votedPhotos.includes(photoId)) {
      setVotedPhotos([...votedPhotos, photoId]);
      toast.success("Vote counted!");
    } else {
      toast.info("You've already voted for this photo");
    }
  };

  const handleUpload = () => {
    toast.success("Upload feature coming soon! Stay tuned.");
  };

  return (
    <section id="photo-contest" className="py-20 px-4 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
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
            <Camera className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Photo Contest
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Share your Maasai culture photographs and vote for your favorites
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleUpload}
            className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2 mx-auto shadow-lg"
          >
            <Upload className="w-5 h-5" />
            Submit Your Photo
          </motion.button>
        </motion.div>

        {/* Contest Info Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 mb-12"
        >
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <Award className="w-10 h-10 mx-auto mb-3" />
              <h4 className="text-xl mb-2">1st Prize</h4>
              <p className="text-white/90">$500 + Featured Exhibition</p>
            </div>
            <div>
              <TrendingUp className="w-10 h-10 mx-auto mb-3" />
              <h4 className="text-xl mb-2">2nd Prize</h4>
              <p className="text-white/90">$300 + Gallery Feature</p>
            </div>
            <div>
              <Camera className="w-10 h-10 mx-auto mb-3" />
              <h4 className="text-xl mb-2">3rd Prize</h4>
              <p className="text-white/90">$200 + Social Media Feature</p>
            </div>
          </div>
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

        {/* Photo Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sortedPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group"
            >
              <div 
                className="relative h-80 overflow-hidden cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <ImageWithFallback
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Ranking Badge */}
                {index < 3 && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                    <Award className="w-6 h-6" />
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs">
                  {photo.category}
                </div>

                {/* View Details on Hover */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <p className="text-white text-lg">{photo.title}</p>
                  <p className="text-white/80 text-sm">{photo.photographer}</p>
                </motion.div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {photo.views}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className={`w-4 h-4 ${votedPhotos.includes(photo.id) ? "fill-red-600 text-red-600" : ""}`} />
                      {photo.votes}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{photo.description}</p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVote(photo.id)}
                  disabled={votedPhotos.includes(photo.id)}
                  className={`w-full py-3 rounded-lg transition-all flex items-center justify-center gap-2 ${
                    votedPhotos.includes(photo.id)
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-red-600 text-white hover:bg-red-700"
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  {votedPhotos.includes(photo.id) ? "Voted" : "Vote"}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rules & Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl mb-6 text-center">Contest Guidelines</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg mb-3">Submission Rules:</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <div className="bg-red-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  Photos must be original work
                </li>
                <li className="flex items-start gap-2">
                  <div className="bg-red-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  Must feature Maasai culture or people
                </li>
                <li className="flex items-start gap-2">
                  <div className="bg-red-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  Subjects must have given permission
                </li>
                <li className="flex items-start gap-2">
                  <div className="bg-red-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  High resolution (minimum 2MB)
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg mb-3">Judging Criteria:</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <div className="bg-orange-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  Cultural authenticity and respect
                </li>
                <li className="flex items-start gap-2">
                  <div className="bg-orange-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  Technical quality and composition
                </li>
                <li className="flex items-start gap-2">
                  <div className="bg-orange-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  Storytelling and emotional impact
                </li>
                <li className="flex items-start gap-2">
                  <div className="bg-orange-600 rounded-full p-1 mt-1 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  Community votes (30% of total score)
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Photo Detail Modal */}
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full"
          >
            <div className="relative">
              <ImageWithFallback
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl hover:bg-white/30 transition-colors"
              >
                ×
              </motion.button>
            </div>
            <div className="bg-white rounded-lg p-6 mt-4">
              <h3 className="text-2xl mb-2">{selectedPhoto.title}</h3>
              <p className="text-gray-600 mb-4">by {selectedPhoto.photographer} • {selectedPhoto.location}</p>
              <p className="text-gray-700 mb-4">{selectedPhoto.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    {selectedPhoto.views} views
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    {selectedPhoto.votes} votes
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleVote(selectedPhoto.id)}
                  disabled={votedPhotos.includes(selectedPhoto.id)}
                  className={`px-6 py-2 rounded-lg transition-all flex items-center gap-2 ${
                    votedPhotos.includes(selectedPhoto.id)
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-red-600 text-white hover:bg-red-700"
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  {votedPhotos.includes(selectedPhoto.id) ? "Voted" : "Vote Now"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
