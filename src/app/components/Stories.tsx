import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { BookOpen, Heart, Sparkles } from "lucide-react";
import { useState } from "react";

interface Story {
  id: number;
  title: string;
  category: "Legend" | "Personal" | "Creation" | "Wisdom";
  author: string;
  excerpt: string;
  fullStory: string;
  moral: string;
}

export function Stories() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const stories: Story[] = [
    {
      id: 1,
      title: "How Enkai Gave Cattle to the Maasai",
      category: "Creation",
      author: "Elder Ole Sankale",
      excerpt: "In the beginning, Enkai lived in the sky with all the cattle. One day, he decided to send them down to earth...",
      fullStory: "In the beginning, Enkai (God) lived in the sky with all the cattle in the world. The earth below was empty and barren. Enkai looked down and saw the Maasai people struggling to survive. Moved by compassion, he created a giant fig tree that connected the sky to the earth. Down this tree, he sent all the cattle to the Maasai people. The cattle walked down the bark of the tree, one by one, until all had reached the earth. This is why the Maasai believe that all cattle in the world belong to them, as a sacred gift from Enkai. It is also why we respect the fig tree and never cut it down, for it was the bridge between heaven and earth.",
      moral: "Cattle are a divine gift and sacred responsibility, not mere property."
    },
    {
      id: 2,
      title: "The Lion and the Warrior",
      category: "Legend",
      author: "Mama Nashipai",
      excerpt: "A young warrior named Parsaloi once faced a lion with only his spear and courage...",
      fullStory: "Long ago, a young warrior named Parsaloi was herding cattle when a massive lion appeared. The lion had been terrorizing villages, and many warriors had tried and failed to defeat it. Parsaloi stood his ground, remembering the teachings of his elders: 'A warrior's courage is measured not by the absence of fear, but by acting despite it.' He faced the lion, singing his warrior song. The lion charged, but Parsaloi remained calm, waiting for the perfect moment. With one precise thrust of his spear, he defended his people. The elders declared that true strength comes from patience, preparation, and respect for your opponent.",
      moral: "True courage is acting with wisdom despite fear, not the absence of fear itself."
    },
    {
      id: 3,
      title: "My First Day as a Herder",
      category: "Personal",
      author: "Joseph Ole Simel",
      excerpt: "I was only six years old when my father first trusted me to watch the cattle alone...",
      fullStory: "I was only six years old when my father first trusted me to watch the cattle alone. I felt so proud wearing my red shuka and carrying my small herding stick. But when a calf wandered toward the river, panic filled my heart. I ran after it, forgetting everything my father taught me about staying calm around cattle. The calf sensed my fear and ran faster. Then I heard my grandfather's voice in my memory: 'Cattle are like children—they follow calm confidence, not frantic energy.' I stopped running, took a deep breath, and began singing the herding song my mother taught me. The calf stopped, turned, and walked back to me. That day, I learned that leadership is about inner peace, not force.",
      moral: "Leadership comes from inner calm and confidence, not force or panic."
    },
    {
      id: 4,
      title: "The Wisdom of Patience",
      category: "Wisdom",
      author: "Elder Tipis Ole Saitoti",
      excerpt: "A young man once asked an elder, 'How do I become wealthy quickly?'",
      fullStory: "A young man once asked an elder, 'How do I become wealthy quickly?' The elder smiled and said, 'Come, help me watch my cattle.' For seven days, the young man accompanied the elder, watching the cattle graze, move to water, and rest under trees. He grew impatient, thinking the elder had forgotten his question. On the seventh day, the elder asked, 'What have you learned?' The young man replied, 'Only that cattle move slowly.' The elder nodded, 'And yet, they grow. They multiply. They become a herd. Wealth, like cattle, cannot be rushed. It grows through daily care, patience, and understanding of natural rhythms. Those who seek quick wealth are like those who try to make grass grow by pulling it—they destroy what they seek to build.'",
      moral: "True wealth grows through patience, consistency, and respect for natural processes."
    },
    {
      id: 5,
      title: "The Girl Who Saved Her Village",
      category: "Legend",
      author: "Mama Kinyua",
      excerpt: "During a terrible drought, when all hope seemed lost, a young girl named Naserian had a dream...",
      fullStory: "During a terrible drought, when all hope seemed lost, a young girl named Naserian had a dream. Enkai showed her a hidden spring deep in the mountains, guarded by a giant serpent. The elders were skeptical—why would Enkai speak to a child? But Naserian's grandmother saw the truth in her eyes. Against tradition, Naserian led a small group to the mountains. They found the spring exactly as described. The serpent appeared, but instead of attacking, it spoke: 'Enkai sent me to test your people. Only those humble enough to listen to a child have the wisdom to receive this gift.' The spring saved the village and still flows today.",
      moral: "Wisdom can come from unexpected sources; humility opens doors that pride keeps closed."
    },
    {
      id: 6,
      title: "The Unity of the Age-Set",
      category: "Personal",
      author: "Warrior Ole Kashu",
      excerpt: "We were seven young men going through warrior initiation together. We thought we were strong individually...",
      fullStory: "We were seven young men going through warrior initiation together. We thought we were strong individually, each trying to prove himself better than the others. One night, our teacher gave us seven sticks and asked each of us to break one. Easy. Then he bound seven sticks together and asked us to break the bundle. None of us could. 'This is age-set,' he said. 'Alone, any of you can be broken. Together, you are unbreakable. Your strength is not your own—it belongs to your brothers.' From that day, we moved as one. When one struggled, six carried him. When celebration came, seven hearts rejoiced together. Thirty years later, those bonds remain stronger than any individual achievement.",
      moral: "Individual strength pales before the power of unity and brotherhood."
    }
  ];

  const categories = ["All", "Creation", "Legend", "Personal", "Wisdom"];

  const filteredStories = selectedCategory === "All" 
    ? stories 
    : stories.filter(s => s.category === selectedCategory);

  return (
    <section id="stories" className="py-20 px-4 bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50">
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
            <BookOpen className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Stories & Oral Traditions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ancient wisdom and personal experiences passed down through generations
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
            src="https://images.unsplash.com/photo-1589941187997-c8502c3a7833?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBlbGRlciUyMHN0b3J5dGVsbGluZ3xlbnwxfHx8fDE3NzUwMzUzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Storytelling"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-8 left-8 right-8 text-white"
          >
            <h3 className="text-3xl md:text-4xl mb-2">The Power of Story</h3>
            <p className="text-xl text-white/90">
              "When an elder dies, a library burns" - Maasai saying
            </p>
          </motion.div>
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

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedStory(story)}
              className="bg-white rounded-xl p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full">
                  {story.category}
                </span>
                <Sparkles className="w-5 h-5 text-yellow-500" />
              </div>
              <h3 className="text-xl mb-2">{story.title}</h3>
              <p className="text-sm text-gray-600 mb-3">Told by {story.author}</p>
              <p className="text-gray-700 line-clamp-3">{story.excerpt}</p>
              <motion.button
                whileHover={{ x: 5 }}
                className="mt-4 text-red-600 hover:text-red-700 flex items-center gap-2"
              >
                Read More
                <Heart className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600 text-white rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-3xl mb-4 text-center">Oral Tradition Lives On</h3>
          <p className="text-xl text-white/90 text-center max-w-3xl mx-auto">
            These stories are more than entertainment—they are education, history, and moral guidance. 
            Every evening, elders gather children and share wisdom through tales that have been perfected 
            over countless generations.
          </p>
        </motion.div>
      </div>

      {/* Story Modal */}
      {selectedStory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedStory(null)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-3xl w-full my-8 p-8 md:p-12"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm bg-purple-100 text-purple-600 px-4 py-2 rounded-full">
                {selectedStory.category}
              </span>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedStory(null)}
                className="text-gray-400 hover:text-gray-600 text-3xl"
              >
                ×
              </motion.button>
            </div>
            <h2 className="text-3xl md:text-4xl mb-4">{selectedStory.title}</h2>
            <p className="text-gray-600 mb-6">Told by {selectedStory.author}</p>
            <div className="prose prose-lg max-w-none mb-6">
              <p className="text-gray-800 leading-relaxed">{selectedStory.fullStory}</p>
            </div>
            <div className="bg-red-50 rounded-lg p-6">
              <h4 className="text-lg mb-2 text-red-600 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Moral of the Story
              </h4>
              <p className="text-gray-700">{selectedStory.moral}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}