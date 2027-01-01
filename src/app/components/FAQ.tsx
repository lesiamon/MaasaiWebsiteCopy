import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, HelpCircle } from "lucide-react";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export function FAQ() {
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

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
  const faq = filteredFAQs[pageIndex];

  const turnPage = (step: number) => {
    const next = pageIndex + step;
    if (next < 0 || next >= filteredFAQs.length) return;
    setDirection(step);
    setPageIndex(next);
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-20 px-4 bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <HelpCircle aria-hidden="true" className="mx-auto mb-4 size-12 text-red-800" />
          <h2 id="faq-heading" className="text-4xl md:text-5xl mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Browse questions about Maasai culture, traditions, and visiting, one page at a time.
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
            <p className="font-medium text-stone-900">Questions and answers</p>
            <label className="flex flex-wrap items-center gap-2 text-sm text-stone-700">
              Topic
              <select
                value={selectedCategory}
                onChange={(event) => {
                  setSelectedCategory(event.target.value);
                  setPageIndex(0);
                  setDirection(1);
                }}
                className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>{category === "All" ? "All topics" : category}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="overflow-hidden border-y border-stone-200 bg-[#fffbf0] [perspective:1200px]">
            <motion.article
              key={faq.question}
              id="faq-page"
              aria-labelledby="faq-question"
              initial={reduceMotion ? false : { rotateY: -direction * 20, opacity: 0.65 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}
              style={{ transformOrigin: direction > 0 ? "left center" : "right center" }}
              className="min-h-72 border-l-4 border-red-800 bg-[#fffbf0] px-5 py-7 sm:px-10 sm:py-9"
            >
              <div className="mx-auto max-w-prose">
                <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-800">{faq.category}</span>
                <h3 id="faq-question" className="mb-5 mt-3 font-serif text-3xl text-red-900 sm:text-4xl">{faq.question}</h3>
                <p className="border-t border-amber-900/20 pt-5 text-base leading-relaxed text-stone-800">{faq.answer}</p>
              </div>
            </motion.article>
          </div>
          <nav aria-label="FAQ pages" className="grid grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-4 sm:px-8">
            {[
              { label: "Previous", step: -1, Icon: ArrowLeft, position: "col-start-1" },
              { label: "Next", step: 1, Icon: ArrowRight, position: "col-start-3" },
            ].map(({ label, step, Icon, position }) => (
              <button
                key={label}
                type="button"
                aria-label={`${label} question`}
                aria-controls="faq-page"
                aria-disabled={pageIndex + step < 0 || pageIndex + step >= filteredFAQs.length}
                onClick={() => turnPage(step)}
                className={`${position} row-start-1 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-red-800 bg-red-800 px-2.5 text-sm font-medium text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 aria-disabled:cursor-default aria-disabled:border-stone-200 aria-disabled:bg-stone-100 aria-disabled:text-stone-600 sm:px-4`}
              >
                {step < 0 && <Icon aria-hidden="true" className="size-4" />}
                {label}
                {step > 0 && <Icon aria-hidden="true" className="size-4" />}
              </button>
            ))}
            <p aria-live="polite" aria-atomic="true" className="col-start-2 row-start-1 text-center text-sm font-medium text-stone-700">
              Page {pageIndex + 1} of {filteredFAQs.length}
              <span className="sr-only">: {faq.question}</span>
            </p>
          </nav>
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl border border-stone-200 bg-white p-8 text-center text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-50"
        >
          <HelpCircle aria-hidden="true" className="mx-auto mb-4 size-12" />
          <h3 className="text-2xl mb-4">Still Have Questions?</h3>
          <p className="mb-6 text-stone-700 dark:text-stone-200">
            We're here to help! Contact us for more information about Maasai culture, visiting, or supporting communities.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="min-h-11 rounded-lg border border-stone-400 px-8 py-3 text-sm font-medium text-inherit transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-4 dark:hover:bg-stone-800"
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
