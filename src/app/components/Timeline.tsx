import { motion } from "motion/react";
import { Calendar, Users, Sparkles, Globe } from "lucide-react";

export function Timeline() {
  const events = [
    {
      year: "1500s",
      title: "Origins",
      description: "Maasai people migrate from the Nile Valley to East Africa",
      icon: Users
    },
    {
      year: "1700s",
      title: "Expansion",
      description: "Maasai territory expands across Kenya and Tanzania",
      icon: Globe
    },
    {
      year: "1800s",
      title: "Warrior Tradition",
      description: "Height of the Maasai warrior culture and pastoral dominance",
      icon: Sparkles
    },
    {
      year: "Present",
      title: "Cultural Preservation",
      description: "Balancing traditional ways with modern life while preserving heritage",
      icon: Calendar
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center mb-16 text-gray-900"
        >
          Our History
        </motion.h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-600 to-orange-600"></div>
          
          <div className="space-y-12">
            {events.map((event, index) => {
              const Icon = event.icon;
              return (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                    <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                      <div className="text-red-600 text-2xl mb-2">{event.year}</div>
                      <h3 className="text-xl mb-2">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                  
                  {/* Center icon */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-red-600 rounded-full items-center justify-center shadow-lg z-10">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
