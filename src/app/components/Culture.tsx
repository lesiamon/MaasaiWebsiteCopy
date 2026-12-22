import { ImageWithFallback } from "./figma/ImageWithFallback";

const warriorImage = new URL("../../imports/warrior.jpg", import.meta.url).href;
const beadworkImage = new URL("../../imports/beadwork.webp", import.meta.url).href;

export function Culture() {
  const traditions = [
    {
      title: "Traditional Dress",
      description: "The Maasai are renowned for their vibrant red shukas (cloths) and intricate beadwork jewelry. The red color symbolizes bravery, strength, and unity.",
      image: new URL("../../imports/happylady.jpg", import.meta.url).href
    },
    {
      title: "Warrior Culture",
      description: "Young Maasai men undergo warrior training and are known for their jumping dance called 'Adumu'. This demonstrates strength and manhood.",
      image: warriorImage
    },
    {
      title: "Beadwork Art",
      description: "Maasai women create stunning beaded jewelry with symbolic colors. Each color represents specific meanings: red for bravery, blue for energy, white for purity.",
      image: beadworkImage
    }
  ];

  return (
    <section id="culture" className="py-20 px-4 bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-16 text-gray-900">
          Culture & Traditions
        </h2>
        
        <div className="space-y-16">
          {traditions.map((tradition, index) => (
            <div
              key={tradition.title}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <ImageWithFallback
                  src={tradition.image}
                  alt={tradition.title}
                  className="w-full h-80 object-cover rounded-lg shadow-lg"
                />
              </div>
              
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <h3 className="text-3xl mb-4 text-red-600">{tradition.title}</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {tradition.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
