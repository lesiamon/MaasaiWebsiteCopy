import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star, Quote } from "lucide-react";
import { useState } from "react";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Cultural Researcher",
      image: "https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMwMzc2ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "Experiencing Maasai culture firsthand was transformative. The warmth, wisdom, and rich traditions of the Maasai people left an indelible mark on my understanding of community and heritage.",
      rating: 5
    },
    {
      name: "Ole Sankale",
      role: "Maasai Elder",
      image: "https://images.unsplash.com/photo-1602138038255-fd72c20ab750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBlbGRlciUyMHdpc2V8ZW58MXx8fHwxNzczMDc5NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "Our culture is our identity. It connects us to our ancestors and guides us forward. Sharing our traditions with the world helps preserve them for future generations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Travel Photographer",
      image: "https://images.unsplash.com/photo-1625669981647-dc396c990a6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbiUyMHBob3RvZ3JhcGhlcnxlbnwxfHx8fDE3NzMwNzk2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "The vibrant colors, the powerful ceremonies, and the genuine hospitality made this one of the most memorable experiences of my career. Truly remarkable people.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-amber-50 via-yellow-50 to-lime-50">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center mb-16 text-gray-900"
        >
          Testimonials
        </motion.h2>
        
        <div className="relative">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-4xl mx-auto"
          >
            <Quote className="w-12 h-12 text-red-600 mb-6" />
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 italic">
              "{testimonials[activeIndex].text}"
            </p>
            
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <ImageWithFallback
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="text-lg">{testimonials[activeIndex].name}</div>
                  <div className="text-gray-600">{testimonials[activeIndex].role}</div>
                </div>
              </div>
              
              <div className="flex gap-1">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </motion.div>
          
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex ? "bg-red-600 w-8" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}