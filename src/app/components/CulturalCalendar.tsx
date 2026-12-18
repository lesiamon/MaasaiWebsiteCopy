import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { useState } from "react";
import { SkeletonCard, useReady } from "./ui/Skeleton";

interface Event {
  id: number;
  name: string;
  month: string;
  description: string;
  significance: string;
  participants: string;
  duration: string;
  category: "Ceremony" | "Festival" | "Seasonal" | "Spiritual";
}

export function CulturalCalendar() {
  const ready = useReady(400);
  const [selectedMonth, setSelectedMonth] = useState("All");

  const events: Event[] = [
    {
      id: 1,
      name: "Eunoto Ceremony",
      month: "Variable (Every 7-15 years)",
      description: "Warrior graduation ceremony marking transition from warrior to elder",
      significance: "One of the most important Maasai ceremonies, symbolizing maturity and responsibility",
      participants: "Warriors (Moran) and entire community",
      duration: "7-10 days",
      category: "Ceremony"
    },
    {
      id: 2,
      name: "Enkipaata",
      month: "August - September",
      description: "Pre-circumcision ceremony for young boys entering warriorhood",
      significance: "First step in the long journey to becoming a Maasai warrior",
      participants: "Boys aged 12-14 and their families",
      duration: "3-4 days",
      category: "Ceremony"
    },
    {
      id: 3,
      name: "Eudoto/Enkiama",
      month: "December - January",
      description: "Circumcision ceremony for boys becoming warriors",
      significance: "Critical rite of passage marking entry into manhood",
      participants: "Initiates and community members",
      duration: "1-2 months (including recovery)",
      category: "Ceremony"
    },
    {
      id: 4,
      name: "Emuratta",
      month: "June - August",
      description: "Female circumcision ceremony (now largely discontinued)",
      significance: "Traditional coming-of-age for girls",
      participants: "Young women and female community members",
      duration: "Varies",
      category: "Ceremony"
    },
    {
      id: 5,
      name: "Long Rains Season",
      month: "March - May",
      description: "Main rainy season when grass is plentiful",
      significance: "Time of abundance, ceremonies, and celebrations",
      participants: "Entire community",
      duration: "2-3 months",
      category: "Seasonal"
    },
    {
      id: 6,
      name: "Short Rains Season",
      month: "October - December",
      description: "Secondary rainy season important for grazing",
      significance: "Preparation for ceremonies and gatherings",
      participants: "Entire community",
      duration: "2-3 months",
      category: "Seasonal"
    },
    {
      id: 7,
      name: "Dry Season Gathering",
      month: "January - February",
      description: "Communities gather at water sources during drought",
      significance: "Sharing of resources and strengthening social bonds",
      participants: "Multiple communities",
      duration: "Ongoing during dry season",
      category: "Seasonal"
    },
    {
      id: 8,
      name: "Olngesherr",
      month: "Variable",
      description: "Meat-eating ceremony for warriors",
      significance: "Strengthens warrior bonds and hunting skills",
      participants: "Warriors (Moran)",
      duration: "1-2 weeks",
      category: "Festival"
    },
    {
      id: 9,
      name: "Marriage Ceremonies",
      month: "Year-round (peak in dry seasons)",
      description: "Traditional wedding celebrations with cattle exchanges",
      significance: "Unites families and communities",
      participants: "Families and community",
      duration: "3-7 days",
      category: "Ceremony"
    },
    {
      id: 10,
      name: "Rain Prayer Gatherings",
      month: "Before rainy seasons",
      description: "Spiritual ceremonies calling for rain",
      significance: "Connects community with Enkai (God)",
      participants: "Elders and spiritual leaders",
      duration: "1-2 days",
      category: "Spiritual"
    },
    {
      id: 11,
      name: "Harvest Celebrations",
      month: "July - September",
      description: "Celebrating honey harvest and seasonal bounty",
      significance: "Giving thanks for nature's provision",
      participants: "Entire community",
      duration: "Varies",
      category: "Festival"
    },
    {
      id: 12,
      name: "New Year Blessing",
      month: "January",
      description: "Elders bless the community for the coming year",
      significance: "Spiritual protection and prosperity prayers",
      participants: "Entire community",
      duration: "1 day",
      category: "Spiritual"
    }
  ];

  const months = ["All", ...Array.from(new Set(events.map(e => e.month)))];

  const filteredEvents = selectedMonth === "All" 
    ? events 
    : events.filter(e => e.month === selectedMonth);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Ceremony": return "bg-red-100 text-red-600";
      case "Festival": return "bg-orange-100 text-orange-600";
      case "Seasonal": return "bg-green-100 text-green-600";
      case "Spiritual": return "bg-purple-100 text-purple-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <section id="calendar" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <Calendar className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Cultural Calendar
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore the rich tapestry of Maasai ceremonies, festivals, and seasonal celebrations throughout the year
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
            src="https://images.unsplash.com/photo-1769877820291-f5b7ee398ab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBjZXJlbW9ueSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3MzA3OTcxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Cultural Ceremony"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-8 left-8 text-white"
          >
            <h3 className="text-3xl md:text-4xl mb-2">Year-Round Celebrations</h3>
            <p className="text-xl text-white/90">Every season brings unique traditions and gatherings</p>
          </motion.div>
        </motion.div>

        {/* Category Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {["Ceremony", "Festival", "Seasonal", "Spiritual"].map((category) => (
            <div key={category} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full ${getCategoryColor(category)}`}></div>
              <span className="text-gray-700">{category}</span>
            </div>
          ))}
        </motion.div>

        {/* Events Grid */}
        {!ready ? (
          <div className="grid md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
        <div className="space-y-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm ${getCategoryColor(event.category)}`}>
                        {event.category}
                      </span>
                      <h3 className="text-2xl md:text-3xl">{event.name}</h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{event.month}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{event.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{event.participants}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm uppercase text-gray-500 mb-1">Description</h4>
                    <p className="text-gray-700">{event.description}</p>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4">
                    <h4 className="text-sm uppercase text-red-600 mb-1">Significance</h4>
                    <p className="text-gray-700">{event.significance}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl mb-4">Living Calendar</h3>
              <p className="text-white/90 mb-4">
                The Maasai calendar is not fixed by dates but follows natural cycles—the rains, 
                the grass, the stars. Ceremonies happen when elders determine the time is right.
              </p>
              <p className="text-white/90">
                This connection to nature ensures that traditions remain in harmony with the environment 
                and the needs of the community.
              </p>
            </div>
            <div>
              <h3 className="text-3xl mb-4">Community Centered</h3>
              <p className="text-white/90 mb-4">
                Every ceremony involves the entire community, strengthening social bonds and passing 
                knowledge to younger generations.
              </p>
              <p className="text-white/90">
                Visitors are often welcomed to observe certain ceremonies, offering a unique window 
                into Maasai culture and spirituality.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}