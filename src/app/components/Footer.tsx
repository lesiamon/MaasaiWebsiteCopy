import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl mb-4 text-red-500">Maasai</h3>
            <p className="text-gray-400">
              Preserving and celebrating the rich cultural heritage of the Maasai people.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/culture" className="hover:text-white transition-colors">Culture &amp; History</Link></li>
              <li><Link to="/experience" className="hover:text-white transition-colors">Experience</Link></li>
              <li><Link to="/learn" className="hover:text-white transition-colors">Learn</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/visit" className="hover:text-white transition-colors">Cultural Tours</Link></li>
              <li><Link to="/community#support" className="hover:text-white transition-colors">Support Communities</Link></li>
              <li><Link to="/experience#workshops" className="hover:text-white transition-colors">Educational Programs</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-red-500 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Maasai Cultural Heritage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
