import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Users, MapPin, Heart } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-center mb-16 text-gray-900">
          About the Maasai
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1709427327748-a6ebaf65a691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWFzYWklMjB2aWxsYWdlJTIwa2VueWF8ZW58MXx8fHwxNzcxNDA0NzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Maasai Village"
              className="w-full h-96 object-cover rounded-lg shadow-xl"
            />
          </div>
          
          <div>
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
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="inline-block p-4 bg-red-100 rounded-full mb-4">
              <Users className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl mb-2">Population</h3>
            <p className="text-gray-600">Over 1 million people across Kenya and Tanzania</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-block p-4 bg-red-100 rounded-full mb-4">
              <MapPin className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl mb-2">Location</h3>
            <p className="text-gray-600">East African Great Rift Valley</p>
          </div>

          <div className="text-center p-6">
            <div className="inline-block p-4 bg-red-100 rounded-full mb-4">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl mb-2">Heritage</h3>
            <p className="text-gray-600">Rich traditions passed down through generations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
