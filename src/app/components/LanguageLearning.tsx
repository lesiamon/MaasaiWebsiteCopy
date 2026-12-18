import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Volume2, BookOpen, Award, PlayCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Phrase {
  maa: string;
  english: string;
  pronunciation: string;
  category: string;
}

export function LanguageLearning() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [playingPhrase, setPlayingPhrase] = useState<string | null>(null);

  const phrases: Phrase[] = [
    { maa: "Sopa", english: "Hello", pronunciation: "SO-pa", category: "Greetings" },
    { maa: "Ashe oleng", english: "Thank you very much", pronunciation: "AH-shay oh-LENG", category: "Greetings" },
    { maa: "Takwenya", english: "Goodbye", pronunciation: "tahk-WHEN-ya", category: "Greetings" },
    { maa: "Kaserian engai", english: "How are you?", pronunciation: "kah-SEHR-ee-an en-GUY", category: "Greetings" },
    { maa: "Meishipai", english: "I am fine", pronunciation: "may-SHIP-eye", category: "Responses" },
    { maa: "Koore", english: "Please", pronunciation: "KOH-reh", category: "Courtesy" },
    { maa: "Sere", english: "Peace", pronunciation: "SEH-reh", category: "Common" },
    { maa: "Ndaa", english: "Yes", pronunciation: "n-DAH", category: "Responses" },
    { maa: "Mme", english: "No", pronunciation: "m-MEH", category: "Responses" },
    { maa: "Enkare", english: "Water", pronunciation: "en-KAH-reh", category: "Nature" },
    { maa: "Enkima", english: "Food", pronunciation: "en-KEE-mah", category: "Daily Life" },
    { maa: "Enkang", english: "Home/Village", pronunciation: "en-KAHNG", category: "Daily Life" },
    { maa: "Enkai", english: "God/Sky", pronunciation: "en-KAI", category: "Spiritual" },
    { maa: "Inkishu", english: "Cattle", pronunciation: "in-KEE-shoo", category: "Nature" },
    { maa: "Oltarakwai", english: "Boy", pronunciation: "ol-tah-rah-KWAI", category: "People" },
    { maa: "Entarakwai", english: "Girl", pronunciation: "en-tah-rah-KWAI", category: "People" },
    { maa: "Olkitok", english: "Young warrior", pronunciation: "ol-KEE-tok", category: "People" },
    { maa: "Kokoo", english: "Very good", pronunciation: "koh-KOH", category: "Expressions" },
    { maa: "Sidai", english: "Fine/Good", pronunciation: "see-DAI", category: "Expressions" },
    { maa: "Oltau", english: "Lion", pronunciation: "ol-TAU", category: "Wildlife" }
  ];

  const categories = ["All", ...Array.from(new Set(phrases.map(p => p.category)))];

  const filteredPhrases = selectedCategory === "All" 
    ? phrases 
    : phrases.filter(p => p.category === selectedCategory);

  const playPronunciation = (phrase: string) => {
    setPlayingPhrase(phrase);
    toast.info("Audio feature coming soon!");
    setTimeout(() => setPlayingPhrase(null), 1000);
  };

  return (
    <section id="language" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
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
            <BookOpen className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Learn Maa Language
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the beautiful Maasai language - essential phrases, pronunciation guides, and cultural context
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
            src="https://images.unsplash.com/photo-1656266463511-2456b9640f66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbGFuZ3VhZ2UlMjBsZWFybmluZyUyMGJvb2tzfGVufDF8fHx8MTc3MTU3NjU5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Language Learning"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white">
            <h3 className="text-3xl md:text-4xl mb-2">Start Your Journey</h3>
            <p className="text-xl text-white/90">Master the basics of Maa in minutes</p>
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

        {/* Phrases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredPhrases.map((phrase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full">
                  {phrase.category}
                </span>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => playPronunciation(phrase.maa)}
                  className={`p-2 rounded-full transition-colors ${
                    playingPhrase === phrase.maa 
                      ? "bg-red-600 text-white" 
                      : "bg-gray-100 text-gray-600 hover:bg-red-100"
                  }`}
                >
                  <Volume2 className="w-5 h-5" />
                </motion.button>
              </div>
              <h3 className="text-2xl text-red-600 mb-2">{phrase.maa}</h3>
              <p className="text-gray-600 text-sm mb-2">/{phrase.pronunciation}/</p>
              <p className="text-lg text-gray-900">{phrase.english}</p>
            </motion.div>
          ))}
        </div>

        {/* Learning Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-gradient-to-br from-red-600 to-orange-600 text-white rounded-xl p-8 text-center">
            <PlayCircle className="w-12 h-12 mx-auto mb-4" />
            <h4 className="text-xl mb-2">Practice Daily</h4>
            <p className="text-white/90">Spend 10 minutes each day to master the basics</p>
          </div>
          <div className="bg-gradient-to-br from-orange-600 to-yellow-600 text-white rounded-xl p-8 text-center">
            <Volume2 className="w-12 h-12 mx-auto mb-4" />
            <h4 className="text-xl mb-2">Listen & Repeat</h4>
            <p className="text-white/90">Pronunciation is key to being understood</p>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl p-8 text-center">
            <Award className="w-12 h-12 mx-auto mb-4" />
            <h4 className="text-xl mb-2">Cultural Context</h4>
            <p className="text-white/90">Understanding when to use each phrase matters</p>
          </div>
        </motion.div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl mb-6 text-center">Did You Know?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h4 className="text-lg mb-2">Maa is Tonal</h4>
                <p className="text-gray-600">The meaning of words can change based on pitch and intonation</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h4 className="text-lg mb-2">Oral Tradition</h4>
                <p className="text-gray-600">Maa was traditionally an oral language, passed down through storytelling</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
