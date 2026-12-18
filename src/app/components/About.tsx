import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Users, MapPin, Heart } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center mb-16 text-gray-900"
        >
          About the Maasai
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1709427327748-a6ebaf65a691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjB2aWxsYWdlJTIwa2VueWF8ZW58MXx8fHwxNzcxNDA0NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Maasai Village"
              className="w-full h-96 object-cover rounded-lg shadow-xl hover:shadow-2xl transition-shadow"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-gray-700 mb-6">
              The Maasai are a Nilotic ethnic group inhabiting northern, central and southern Kenya 
              and northern Tanzania. They are among the best known local populations internationally 
              due to their residence near the many game parks of the African Great Lakes, and their 
              distinctive customs and dress.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              The Maasai speak the Maa language, a member of the Nilotic language family that is 
              related to the Dinka, Kalenjin and Nuer languages. They are known for their fierce 
              warriors, stunning attire, and rich cultural traditions that have been preserved for 
              centuries.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Users, title: "Population", desc: "Over 1 million people across Kenya and Tanzania" },
            { icon: MapPin, title: "Location", desc: "East African Great Rift Valley" },
            { icon: Heart, title: "Heritage", desc: "Rich traditions passed down through generations" }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center p-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-block p-4 bg-red-100 rounded-full mb-4"
                >
                  <Icon className="w-8 h-8 text-red-600" />
                </motion.div>
                <h3 className="text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
