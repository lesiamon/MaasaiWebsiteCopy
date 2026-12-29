import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Camera, Upload, Award, Heart, Eye, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import portraitPrizePhoto from "../../imports/herograndpa.jpg";
import beadworkPrizePhoto from "../../imports/beadwork.webp";
import dancePrizePhoto from "../../imports/twomenjumping.jpg";

const prizes = [
  { title: "1st Prize", detail: "KSH 65,000 + Featured Exhibition", image: portraitPrizePhoto, position: "50% 40%", Icon: Award },
  { title: "2nd Prize", detail: "KSH 39,000 + Gallery Feature", image: beadworkPrizePhoto, position: "50% 55%", Icon: TrendingUp },
  { title: "3rd Prize", detail: "KSH 26,000 + Social Media Feature", image: dancePrizePhoto, position: "50% 55%", Icon: Camera },
];

interface Photo {
  id: number;
  title: string;
  photographer: string;
  location: string;
  views: number;
  image: string;
  description: string;
  category: string;
}

function VoteButton({ title, detailed = false }: { title: string; detailed?: boolean }) {
  return (
    <button
      type="button"
      aria-label={`Vote for ${title}`}
      onClick={() => toast.info("Feature coming soon", { id: "photo-voting-coming-soon" })}
      className={`${detailed ? "" : "w-full"} inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-red-800 px-4 py-2 text-sm font-medium text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800`}
    >
      <Heart aria-hidden="true" className="size-5" />
      {detailed ? "Vote Now" : "Vote"}
    </button>
  );
}

export function PhotoContest() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const photos: Photo[] = [
    {
      id: 1,
      title: "Warrior at Sunset",
      photographer: "Sarah Thompson",
      location: "Maasai Mara, Kenya",
      views: 1250,
      image: new URL("../../imports/warrior.jpg", import.meta.url).href,
      description: "A young Maasai warrior silhouetted against the golden savanna sunset",
      category: "Portrait"
    },
    {
      id: 2,
      title: "Beadwork Beauty",
      photographer: "James Kamau",
      location: "Amboseli, Kenya",
      views: 980,
      image: new URL("../../imports/beadwork.webp", import.meta.url).href,
      description: "Close-up of intricate traditional Maasai beadwork",
      category: "Culture"
    },
    {
      id: 3,
      title: "Cattle Drive",
      photographer: "Maria Santos",
      location: "Northern Tanzania",
      views: 875,
      image: new URL("../../imports/cattle.webp", import.meta.url).href,
      description: "Maasai herders guiding their cattle across the vast plains",
      category: "Lifestyle"
    },
    {
      id: 4,
      title: "Village Life",
      photographer: "David Omondi",
      location: "Kajiado, Kenya",
      views: 1540,
      image: new URL("../../imports/villageroundboma.jpg", import.meta.url).href,
      description: "Traditional Maasai village with Mount Kilimanjaro in background",
      category: "Landscape"
    },
    {
      id: 5,
      title: "Mother and Child",
      photographer: "Lisa Chen",
      location: "Ngorongoro, Tanzania",
      views: 1920,
      image: new URL("../../imports/mumandchild.jpg", import.meta.url).href,
      description: "Tender moment between Maasai mother and her baby",
      category: "Portrait"
    },
    {
      id: 6,
      title: "Jumping Dance",
      photographer: "Alex Kimani",
      location: "Maasai Mara, Kenya",
      views: 1340,
      image: new URL("../../imports/twomenjumping.jpg", import.meta.url).href,
      description: "Warriors performing the traditional Adumu jumping dance",
      category: "Culture"
    },
    {
      id: 7,
      title: "Golden Hour",
      photographer: "Emma Wilson",
      location: "Serengeti, Tanzania",
      views: 1050,
      image: new URL("../../imports/villagesunset.jpg", import.meta.url).href,
      description: "Maasai herder walking through golden grasslands at dusk",
      category: "Landscape"
    },
    {
      id: 8,
      title: "Elder Wisdom",
      photographer: "Michael Ndungu",
      location: "Laikipia, Kenya",
      views: 1650,
      image: new URL("../../imports/oldman.jpg", import.meta.url).href,
      description: "Portrait of a Maasai elder sharing stories with children",
      category: "Portrait"
    },
    {
      id: 9,
      title: "Sunrise Ceremony",
      photographer: "Rachel Kimutai",
      location: "Loita Hills, Kenya",
      views: 1180,
      image: new URL("../../imports/happylady.jpg", import.meta.url).href,
      description: "Traditional ceremony taking place at dawn",
      category: "Culture"
    }
  ];

  const categories = ["All", ...Array.from(new Set(photos.map(p => p.category)))];

  const filteredPhotos = selectedCategory === "All" 
    ? photos 
    : photos.filter(p => p.category === selectedCategory);

  const handleUpload = () => {
    toast.success("Upload feature coming soon! Stay tuned.");
  };

  return (
    <section id="photo-contest" className="py-20 px-4 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50">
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
            Browse photographs of Maasai culture. Voting is coming soon.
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
          className="mb-12 grid gap-4 text-white md:grid-cols-3"
        >
          {prizes.map(({ title, detail, image, position, Icon }) => (
            <div key={title} className="relative isolate flex min-h-60 flex-col items-start justify-end overflow-hidden rounded-2xl bg-stone-900 p-5 shadow-md sm:p-6">
              <ImageWithFallback src={image} alt="" className="absolute inset-0 -z-20 block size-full object-cover" style={{ objectPosition: position }} />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/65 to-black/5" />
              <span className="mb-3 grid size-9 place-items-center rounded-full bg-amber-100 text-stone-900">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mb-1 text-xl font-semibold text-white">{title}</h3>
              <p className="text-sm text-white">{detail}</p>
            </div>
          ))}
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
          {filteredPhotos.map((photo, index) => (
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
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{photo.description}</p>

                <VoteButton title={photo.title} />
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
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    {selectedPhoto.views} views
                  </div>
                </div>
                <VoteButton title={selectedPhoto.title} detailed />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
