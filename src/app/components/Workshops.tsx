import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, Clock, Users, MapPin, Award } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Workshop {
  id: number;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  price: number;
  maxParticipants: number;
  enrolled: number;
  schedule: string[];
  includes: string[];
  image: string;
}

export function Workshops() {
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);

  const workshops: Workshop[] = [
    {
      id: 1,
      title: "Beadwork Basics",
      description: "Learn traditional Maasai beading techniques and create your own jewelry piece",
      instructor: "Mama Nasieku Ole Kinyua",
      duration: "3 hours",
      level: "Beginner",
      price: 75,
      maxParticipants: 12,
      enrolled: 8,
      schedule: ["Saturdays 10am-1pm", "Wednesdays 2pm-5pm"],
      includes: ["All materials", "Take-home piece", "Certificate", "Refreshments"],
      image: "https://images.unsplash.com/photo-1617969485919-5791a03a75b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29ya3Nob3AlMjBjcmFmdHMlMjBjbGFzc3xlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      title: "Traditional Cooking Class",
      description: "Master authentic Maasai recipes and cooking techniques over open fire",
      instructor: "Mama Lydia Parsaloi",
      duration: "4 hours",
      level: "All Levels",
      price: 95,
      maxParticipants: 10,
      enrolled: 6,
      schedule: ["Sundays 9am-1pm"],
      includes: ["Ingredients", "Recipes booklet", "Lunch", "Cooking utensils demo"],
      image: "https://images.unsplash.com/photo-1617969485919-5791a03a75b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29ya3Nob3AlMjBjcmFmdHMlMjBjbGFzc3xlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      title: "Maa Language Immersion",
      description: "Intensive language workshop focusing on conversational Maa and cultural context",
      instructor: "Elder Ole Sankale",
      duration: "2 days (6 hours total)",
      level: "Beginner",
      price: 150,
      maxParticipants: 15,
      enrolled: 12,
      schedule: ["Weekend intensives (Sat-Sun)"],
      includes: ["Workbook", "Audio resources", "Certificate", "Cultural insights"],
      image: "https://images.unsplash.com/photo-1617969485919-5791a03a75b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29ya3Nob3AlMjBjcmFmdHMlMjBjbGFzc3xlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      title: "Traditional Dance Workshop",
      description: "Learn the Adumu jumping dance and other traditional Maasai movements",
      instructor: "Warrior Ole Kashu",
      duration: "2 hours",
      level: "All Levels",
      price: 50,
      maxParticipants: 20,
      enrolled: 15,
      schedule: ["Fridays 5pm-7pm", "Sundays 3pm-5pm"],
      includes: ["Traditional attire provided", "Video recording", "Refreshments"],
      image: "https://images.unsplash.com/photo-1617969485919-5791a03a75b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29ya3Nob3AlMjBjcmFmdHMlMjBjbGFzc3xlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      title: "Cultural Immersion Weekend",
      description: "Full immersion experience including village stay, traditional activities, and ceremonies",
      instructor: "Community Elders",
      duration: "2 days/1 night",
      level: "All Levels",
      price: 350,
      maxParticipants: 8,
      enrolled: 5,
      schedule: ["Monthly (First weekend)"],
      includes: ["Accommodation", "All meals", "Activities", "Transportation", "Guide"],
      image: "https://images.unsplash.com/photo-1617969485919-5791a03a75b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29ya3Nob3AlMjBjcmFmdHMlMjBjbGFzc3xlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 6,
      title: "Storytelling & Oral History",
      description: "Learn the art of traditional storytelling and preserve cultural narratives",
      instructor: "Elder Tipis Ole Saitoti",
      duration: "3 hours",
      level: "Intermediate",
      price: 65,
      maxParticipants: 15,
      enrolled: 9,
      schedule: ["Thursdays 4pm-7pm"],
      includes: ["Recording session", "Story collection", "Tea and snacks"],
      image: "https://images.unsplash.com/photo-1617969485919-5791a03a75b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29ya3Nob3AlMjBjcmFmdHMlMjBjbGFzc3xlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const handleBooking = (workshop: Workshop) => {
    toast.success(`Booking request sent for "${workshop.title}"!`);
    setSelectedWorkshop(null);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-green-100 text-green-600";
      case "Intermediate": return "bg-yellow-100 text-yellow-600";
      case "Advanced": return "bg-red-100 text-red-600";
      default: return "bg-blue-100 text-blue-600";
    }
  };

  return (
    <section id="workshops" className="py-20 px-4 bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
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
            <Award className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Cultural Workshops
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hands-on experiences taught by Maasai elders and artisans—learn authentic skills and traditions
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
            src="https://images.unsplash.com/photo-1617969485919-5791a03a75b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29ya3Nob3AlMjBjcmFmdHMlMjBjbGFzc3xlbnwxfHx8fDE3NzE1NzY2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-8 left-8 text-white"
          >
            <h3 className="text-3xl md:text-4xl mb-2">Learn From the Masters</h3>
            <p className="text-xl text-white/90">Traditional skills taught by community experts</p>
          </motion.div>
        </motion.div>

        {/* Workshops Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workshops.map((workshop, index) => {
            const spotsLeft = workshop.maxParticipants - workshop.enrolled;
            const percentFull = (workshop.enrolled / workshop.maxParticipants) * 100;
            
            return (
              <motion.div
                key={workshop.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={workshop.image}
                    alt={workshop.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-lg px-3 py-1">
                    <span className="text-xl text-red-600">${workshop.price}</span>
                  </div>
                  <div className={`absolute top-4 left-4 ${getLevelColor(workshop.level)} rounded-full px-3 py-1 text-xs`}>
                    {workshop.level}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl mb-2">{workshop.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{workshop.description}</p>

                  <div className="space-y-2 mb-4 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>Instructor: {workshop.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{workshop.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>{spotsLeft} spots left (of {workshop.maxParticipants})</span>
                    </div>
                  </div>

                  {/* Enrollment Progress */}
                  <div className="mb-4">
                    <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-red-600 h-full transition-all"
                        style={{ width: `${percentFull}%` }}
                      ></div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedWorkshop(workshop)}
                    className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    View Details & Book
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Award className="w-12 h-12 mx-auto mb-3" />
              <h4 className="text-xl mb-2">Certificate Included</h4>
              <p className="text-white/90">Receive official completion certificate</p>
            </div>
            <div>
              <Users className="w-12 h-12 mx-auto mb-3" />
              <h4 className="text-xl mb-2">Small Groups</h4>
              <p className="text-white/90">Intimate learning with personal attention</p>
            </div>
            <div>
              <Calendar className="w-12 h-12 mx-auto mb-3" />
              <h4 className="text-xl mb-2">Flexible Scheduling</h4>
              <p className="text-white/90">Multiple session times available</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Workshop Details Modal */}
      {selectedWorkshop && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedWorkshop(null)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full my-8 p-8"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl mb-2">{selectedWorkshop.title}</h2>
                <p className="text-2xl text-red-600">${selectedWorkshop.price}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={() => setSelectedWorkshop(null)}
                className="text-gray-400 hover:text-gray-600 text-3xl"
              >
                ×
              </motion.button>
            </div>

            <p className="text-gray-700 mb-6">{selectedWorkshop.description}</p>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-lg mb-2">Schedule Options:</h4>
                <ul className="space-y-1">
                  {selectedWorkshop.schedule.map((time, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <Calendar className="w-4 h-4 text-red-600" />
                      {time}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg mb-2">What's Included:</h4>
                <ul className="space-y-1">
                  {selectedWorkshop.includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleBooking(selectedWorkshop)}
              className="w-full bg-red-600 text-white py-4 rounded-lg hover:bg-red-700 transition-colors text-lg"
            >
              Book This Workshop
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
