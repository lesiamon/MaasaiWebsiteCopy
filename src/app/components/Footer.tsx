import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-red-950 via-[#3d1409] to-orange-950 text-white py-14 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Decorative beadwork divider */}
        <div className="flex gap-1 justify-center mb-10">
          {["bg-red-500","bg-yellow-400","bg-green-600","bg-white","bg-red-500","bg-yellow-400","bg-green-600","bg-white","bg-red-500","bg-yellow-400","bg-green-600"].map((c, i) => (
            <span key={i} className={`inline-block w-4 h-4 rounded-full ${c} opacity-80`} />
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <h3 className="text-2xl mb-4 text-yellow-400 font-serif">Maasai</h3>
            <p className="text-red-200/70 text-sm leading-relaxed">
              Preserving and celebrating the rich cultural heritage of the Maasai people.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-yellow-400 mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-red-200/70 text-sm">
              <li><Link to="/culture"    className="hover:text-yellow-300 transition-colors">Culture &amp; History</Link></li>
              <li><Link to="/experience" className="hover:text-yellow-300 transition-colors">Experience</Link></li>
              <li><Link to="/learn"      className="hover:text-yellow-300 transition-colors">Learn</Link></li>
              <li><Link to="/gallery"    className="hover:text-yellow-300 transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-yellow-400 mb-4">Resources</h4>
            <ul className="space-y-2.5 text-red-200/70 text-sm">
              <li><Link to="/visit"                   className="hover:text-yellow-300 transition-colors">Cultural Tours</Link></li>
              <li><Link to="/community#support"       className="hover:text-yellow-300 transition-colors">Support Communities</Link></li>
              <li><Link to="/experience#workshops"    className="hover:text-yellow-300 transition-colors">Educational Programs</Link></li>
              <li><Link to="/shop"                    className="hover:text-yellow-300 transition-colors">Shop</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-yellow-400 mb-4">Follow Us</h4>
            <div className="flex space-x-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label={["Facebook","Instagram","Twitter","YouTube"][i]}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-red-900 transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom beadwork divider */}
        <div className="flex gap-1 justify-center mb-8">
          {["bg-green-600","bg-white","bg-red-500","bg-yellow-400","bg-green-600","bg-white","bg-red-500","bg-yellow-400","bg-green-600","bg-white","bg-red-500"].map((c, i) => (
            <span key={i} className={`inline-block w-3 h-3 rounded-full ${c} opacity-60`} />
          ))}
        </div>

        <div className="text-center text-red-300/50 text-xs">
          <p>&copy; 2026 Maasai Cultural Heritage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
