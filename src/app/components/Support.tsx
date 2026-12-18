import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, GraduationCap, Droplet, Home, Sparkles, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Project {
  id: number;
  title: string;
  description: string;
  goal: number;
  raised: number;
  icon: any;
  impact: string;
  urgency: "High" | "Medium" | "Low";
}

export function Support() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");

  const projects: Project[] = [
    {
      id: 1,
      title: "Education for Girls",
      description: "Build classrooms and provide scholarships for Maasai girls to access quality education",
      goal: 50000,
      raised: 32500,
      icon: GraduationCap,
      impact: "200 girls can attend school for one year",
      urgency: "High"
    },
    {
      id: 2,
      title: "Clean Water Wells",
      description: "Drill and maintain water wells in remote Maasai communities",
      goal: 75000,
      raised: 45000,
      icon: Droplet,
      impact: "5 villages gain access to clean water",
      urgency: "High"
    },
    {
      id: 3,
      title: "Women's Craft Cooperative",
      description: "Support beadwork cooperatives providing income for Maasai women",
      goal: 25000,
      raised: 18500,
      icon: Sparkles,
      impact: "100 women artisans supported",
      urgency: "Medium"
    },
    {
      id: 4,
      title: "Healthcare Clinics",
      description: "Establish mobile clinics bringing healthcare to remote pastoral communities",
      goal: 100000,
      raised: 52000,
      icon: Heart,
      impact: "15 villages receive monthly healthcare visits",
      urgency: "High"
    },
    {
      id: 5,
      title: "Cultural Preservation",
      description: "Document and preserve Maasai language, stories, and traditions",
      goal: 30000,
      raised: 22000,
      icon: Home,
      impact: "Archive of oral histories and traditional knowledge",
      urgency: "Medium"
    },
    {
      id: 6,
      title: "Sustainable Livelihoods",
      description: "Training in sustainable agriculture and alternative income sources",
      goal: 40000,
      raised: 15000,
      icon: TrendingUp,
      impact: "300 families trained in sustainable practices",
      urgency: "Medium"
    }
  ];

  const donationAmounts = [25, 50, 100, 250, 500, 1000];

  const handleDonate = () => {
    const amount = customAmount || selectedAmount;
    if (amount) {
      toast.success(`Thank you for your donation of $${amount}!`);
      setSelectedAmount(null);
      setCustomAmount("");
    } else {
      toast.error("Please select or enter an amount");
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 75) return "bg-green-500";
    if (percentage >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <section id="support" className="py-20 px-4 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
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
            <Heart className="w-16 h-16 text-red-600 mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Support Our Community
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your contribution makes a direct impact on Maasai communities, empowering them while preserving their rich culture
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
            src="https://images.unsplash.com/photo-1720944519195-76650ee46844?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBjb21tdW5pdHklMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzcyNDY2ODU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Community Development"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-8 left-0 right-0 text-center text-white px-8"
          >
            <h3 className="text-3xl md:text-4xl mb-2">Together We Thrive</h3>
            <p className="text-xl text-white/90">100% of donations go directly to community projects</p>
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => {
            const percentage = (project.raised / project.goal) * 100;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="bg-red-100 p-3 rounded-lg"
                    >
                      <project.icon className="w-8 h-8 text-red-600" />
                    </motion.div>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      project.urgency === "High" 
                        ? "bg-red-100 text-red-600" 
                        : project.urgency === "Medium"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600"
                    }`}>
                      {project.urgency} Priority
                    </span>
                  </div>
                  
                  <h3 className="text-xl mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{project.description}</p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>${project.raised.toLocaleString()} raised</span>
                      <span>${project.goal.toLocaleString()} goal</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-full ${getProgressColor(percentage)}`}
                      ></motion.div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(0)}% funded</p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-3 mb-4">
                    <p className="text-sm text-blue-800">
                      <strong>Impact:</strong> {project.impact}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Support This Project
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Donation Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-12"
        >
          <h3 className="text-3xl mb-6 text-center">Make a General Donation</h3>
          
          {/* Quick Amounts */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
            {donationAmounts.map((amount) => (
              <motion.button
                key={amount}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                }}
                className={`py-4 rounded-lg transition-all ${
                  selectedAmount === amount
                    ? "bg-red-600 text-white shadow-lg"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                ${amount}
              </motion.button>
            ))}
          </div>

          {/* Custom Amount */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Or enter custom amount:</label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
              placeholder="Enter amount"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDonate}
            className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white py-4 rounded-lg text-lg hover:shadow-xl transition-all"
          >
            Donate Now
          </motion.button>

          <p className="text-sm text-gray-600 text-center mt-4">
            All donations are tax-deductible. You will receive a receipt via email.
          </p>
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { number: "12,500+", label: "Lives Impacted" },
            { number: "45", label: "Communities Served" },
            { number: "KSH 325M", label: "Total Raised" },
            { number: "100%", label: "Transparency" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-red-600 to-orange-600 text-white rounded-xl p-6 text-center"
            >
              <div className="text-4xl mb-2">{stat.number}</div>
              <div className="text-white/90">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Other Ways to Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-3xl mb-8 text-center">Other Ways to Support</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Home className="w-12 h-12 mx-auto mb-3" />
              <h4 className="text-xl mb-2">Volunteer</h4>
              <p className="text-white/90">Join us on the ground in Kenya</p>
            </div>
            <div className="text-center">
              <Heart className="w-12 h-12 mx-auto mb-3" />
              <h4 className="text-xl mb-2">Sponsor a Child</h4>
              <p className="text-white/90">Direct support for education</p>
            </div>
            <div className="text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-3" />
              <h4 className="text-xl mb-2">Spread Awareness</h4>
              <p className="text-white/90">Share our mission with others</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}