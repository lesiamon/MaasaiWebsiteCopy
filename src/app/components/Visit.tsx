import { MapPin, Phone, Mail } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Visit() {
  return (
    <section id="visit" className="py-20 px-4 bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-16 text-gray-900">
          Visit & Experience
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1623725202930-c40768a6a49a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjBtYXJhJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3MjQ2Njg1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Maasai Mara Landscape"
              className="w-full h-96 object-cover rounded-lg shadow-xl"
            />
          </div>
          
          <div>
            <h3 className="text-3xl mb-6 text-red-600">Experience Maasai Culture</h3>
            <p className="text-lg text-gray-700 mb-8">
              Immerse yourself in the rich traditions of the Maasai people. Visit authentic villages, 
              witness traditional ceremonies, learn about pastoral life, and support local communities 
              through responsible cultural tourism.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-red-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <div className="mb-1">Location</div>
                  <p className="text-gray-600">Kenya & Tanzania, East Africa</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-red-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <div className="mb-1">Phone</div>
                  <p className="text-gray-600">+254 XXX XXX XXX</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-red-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <div className="mb-1">Email</div>
                  <p className="text-gray-600">info@maasaiculture.org</p>
                </div>
              </div>
            </div>

            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-colors w-full md:w-auto">
              Plan Your Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}