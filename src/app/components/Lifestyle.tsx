import { Beef, Home, Flower2, Shield } from "lucide-react";

export function Lifestyle() {
  const lifestyleAspects = [
    {
      icon: Beef,
      title: "Pastoral Life",
      description: "The Maasai are traditionally semi-nomadic pastoralists. Cattle are central to their culture, providing food, wealth, and social status."
    },
    {
      icon: Home,
      title: "Traditional Homes",
      description: "Maasai live in enkaji (houses) made from mud, sticks, grass, and cow dung, built by women. These homes are arranged in a circular settlement called a manyatta."
    },
    {
      icon: Flower2,
      title: "Rites of Passage",
      description: "Life transitions are marked by ceremonies including birth, childhood, warrior initiation, marriage, and elderhood, each with unique traditions."
    },
    {
      icon: Shield,
      title: "Community Values",
      description: "The Maasai value community, respect for elders, courage, and connection to the land. Decision-making is communal, led by elders."
    }
  ];

  return (
    <section id="lifestyle" className="py-20 px-4 bg-gradient-to-br from-cyan-50 via-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-16 text-gray-900">
          Maasai Lifestyle
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {lifestyleAspects.map((aspect) => {
            const Icon = aspect.icon;
            return (
              <div
                key={aspect.title}
                className="p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="inline-block p-3 bg-red-600 text-white rounded-lg mb-4">
                  <Icon size={32} />
                </div>
                <h3 className="text-xl mb-3">{aspect.title}</h3>
                <p className="text-gray-600">{aspect.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
