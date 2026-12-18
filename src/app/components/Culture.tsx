import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Culture() {
  const traditions = [
    {
      title: "Traditional Dress",
      description: "The Maasai are renowned for their vibrant red shukas (cloths) and intricate beadwork jewelry. The red color symbolizes bravery, strength, and unity.",
      image: "https://images.unsplash.com/photo-1605302596032-15e67c3cf66a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nfGVufDF8fHx8MTc3MTQwNDc0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Warrior Culture",
      description: "Young Maasai men undergo warrior training and are known for their jumping dance called 'Adumu'. This demonstrates strength and manhood.",
      image: "https://images.unsplash.com/photo-1768700848350-2b7ddd76dcd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBjdWx0dXJlJTIwZGFuY2V8ZW58MXx8fHwxNzcxNDA0NzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Beadwork Art",
      description: "Maasai women create stunning beaded jewelry with symbolic colors. Each color represents specific meanings: red for bravery, blue for energy, white for purity.",
      image: "https://images.unsplash.com/photo-1760761038705-e328fbc18cec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBqZXdlbHJ5JTIwYmVhZHdvcmt8ZW58MXx8fHwxNzcxNDA0NzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  return (
    <section id="culture" className="py-20 px-4 bg-gray-50">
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
