import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const faqs: FAQItem[] = [
    {
      question: "Who are the Maasai people?",
      answer: "The Maasai are a Nilotic ethnic group inhabiting northern, central and southern Kenya and northern Tanzania. They are among the most well-known ethnic groups in Africa due to their distinctive customs, dress, and residence near many game parks. The Maasai are semi-nomadic pastoralists who have resisted pressures to adopt a more sedentary lifestyle, maintaining their traditional way of life centered around cattle herding.",
      category: "Culture"
    },
    {
      question: "What is the Maasai traditional dress?",
      answer: "Traditional Maasai dress includes bright red shukas (sheets) wrapped around the body, elaborate beaded jewelry, and leather sandals. The color red is significant as it represents bravery, strength, and unity. Women wear large, flat beaded collars called enkoria, while men often wear ochre on their bodies and braided hair. The intricate beadwork patterns carry specific meanings related to age, marital status, and social standing.",
      category: "Culture"
    },
    {
      question: "Is it safe to visit Maasai communities?",
      answer: "Yes, visiting Maasai communities is generally very safe when done through reputable tour operators or cultural programs. The Maasai are known for their hospitality and welcoming nature toward respectful visitors. However, it's important to visit with a guide who understands the culture, to follow local customs, and to have permission before taking photographs. Always book through established organizations that benefit the local community.",
      category: "Visiting"
    },
    {
      question: "What language do the Maasai speak?",
      answer: "The Maasai speak Maa (also called Maasai), which is an Eastern Nilotic language. Most Maasai are also fluent in Swahili (the national language of Kenya and Tanzania) and many younger Maasai also speak English, especially in areas with tourism. Maa is a tonal language with a rich oral tradition, and there are efforts underway to preserve and document the language for future generations.",
      category: "Culture"
    },
    {
      question: "Can I take photos in Maasai villages?",
      answer: "Photography policies vary by community. Always ask for permission before taking any photographs, and be prepared that some communities may ask for a small fee. Never photograph people without their explicit consent, especially during ceremonies. It's considered respectful to show people the photos you've taken and to share copies if possible. Some sacred ceremonies and locations may be off-limits for photography entirely.",
      category: "Visiting"
    },
    {
      question: "What are Maasai age-sets?",
      answer: "Age-sets are groups of men initiated during the same period (usually spanning 7-15 years) who move through life stages together. Members of an age-set share a strong bond throughout their lives, supporting each other in times of need. The main life stages are: childhood, warrior (moran), junior elder, and senior elder. This system provides social structure and ensures the transmission of cultural knowledge across generations.",
      category: "Traditions"
    },
    {
      question: "Why are cattle so important to the Maasai?",
      answer: "Cattle hold spiritual, economic, and social significance for the Maasai. According to Maasai belief, God (Enkai) gave all cattle on earth to the Maasai people, making them sacred. Cattle provide milk, blood, and occasionally meat for nutrition. They're used as currency for bride price, dispute resolution, and ceremonies. A family's wealth and social status are measured by the size and health of their herd, not by money or land ownership.",
      category: "Culture"
    },
    {
      question: "What should I wear when visiting?",
      answer: "Dress modestly and conservatively. For women: long skirts or pants and shirts that cover shoulders are recommended. Avoid tight or revealing clothing. For men: long pants and shirts are appropriate. Comfortable, closed-toe shoes are best for walking in villages. If offered traditional Maasai clothing to try on, feel honored and accept graciously. Remove hats when greeting elders as a sign of respect.",
      category: "Visiting"
    },
    {
      question: "Are there hotels or accommodations in Maasai areas?",
      answer: "Yes, accommodations range from luxury safari lodges to eco-lodges to authentic homestays in Maasai villages (manyattas). Homestays offer the most immersive cultural experience, allowing you to stay with Maasai families and participate in daily activities. Many communities have developed cultural tourism programs with comfortable but basic accommodations that benefit local families directly.",
      category: "Visiting"
    },
    {
      question: "What is the Adumu dance?",
      answer: "The Adumu is the famous Maasai jumping dance performed by young warriors (moran) during ceremonies. Warriors form a circle and take turns jumping as high as possible while keeping their bodies straight, landing in the same spot. The dance demonstrates strength, agility, and stamina. It's often performed during celebrations and is meant to attract the attention of young women. The height achieved is a source of great pride.",
      category: "Traditions"
    },
    {
      question: "How can I support Maasai communities responsibly?",
      answer: "Support communities by: 1) Purchasing authentic Maasai beadwork and crafts directly from artisans, 2) Booking cultural tours through community-based organizations, 3) Staying in locally-owned accommodations, 4) Donating to education and healthcare projects, 5) Avoiding exploitative 'human zoo' tourism, 6) Respecting cultural practices and traditions, 7) Learning about their challenges and advocacy needs.",
      category: "Support"
    },
    {
      question: "What are the main challenges facing Maasai communities today?",
      answer: "Modern challenges include: land loss due to development and conservation efforts, climate change affecting grazing patterns, access to education and healthcare, pressure to abandon traditional lifestyles, conflict over resources, and balancing cultural preservation with modernization. Many communities are working on sustainable solutions that honor tradition while adapting to contemporary realities.",
      category: "General"
    },
    {
      question: "Do Maasai children go to school?",
      answer: "Increasingly, yes. While traditional education happened through oral transmission and hands-on learning, many Maasai families now send children to formal schools. However, challenges remain including: distance to schools, costs, need for children to help with herding, and cultural concerns about Western education. Many communities are working to blend traditional knowledge with modern education.",
      category: "General"
    },
    {
      question: "What is traditional Maasai food?",
      answer: "The traditional Maasai diet centers around cattle products: milk, meat, and blood (mixed with milk). They also consume various plants, honey, and tree bark. Modern Maasai diets have expanded to include maize, rice, potatoes, and cabbage. Food is often cooked over open fires, and meals are communal. Drinking fresh cow's blood mixed with milk is still practiced during ceremonies and for medicinal purposes.",
      category: "Culture"
    },
    {
      question: "Can women own cattle in Maasai culture?",
      answer: "Traditionally, cattle ownership has been male-dominated, with herds typically belonging to men and inherited through male lineage. However, modern changes are occurring. Women can control cattle allocated to them for household needs, and women's cooperatives are creating new economic opportunities. Some communities are evolving to allow women more ownership rights, though practices vary significantly between different Maasai groups.",
      category: "Traditions"
    },
    {
      question: "What is the best time to visit Maasai regions?",
      answer: "The dry seasons (January-February and June-October) are generally best for visiting, with easier travel conditions and optimal wildlife viewing. However, visiting during the rainy seasons (March-May and November-December) offers unique perspectives on pastoral life and lush landscapes. Cultural ceremonies happen year-round but follow the traditional calendar rather than fixed dates. Consult with tour operators about specific events or experiences you hope to witness.",
      category: "Visiting"
    }
  ];

  const categories = ["All", ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFAQs = selectedCategory === "All" 
    ? faqs 
    : faqs.filter(f => f.category === selectedCategory);

  return (
    <section id="faq" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-4xl mx-auto">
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
            <HelpCircle className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about Maasai culture, traditions, and visiting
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

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full">
                      {faq.category}
                    </span>
                  </div>
                  <h3 className="text-lg">{faq.question}</h3>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6 text-gray-400" />
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 text-center"
        >
          <HelpCircle className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl mb-4">Still Have Questions?</h3>
          <p className="text-white/90 mb-6">
            We're here to help! Contact us for more information about Maasai culture, visiting, or supporting communities.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-red-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
