import { Menu, X, Sun, Moon, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router";

interface Props {
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenSearch: () => void;
}

export function Navigation({ darkMode, onToggleDark, onOpenSearch }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Culture", to: "/culture" },
    { label: "Experience", to: "/experience" },
    { label: "Gallery", to: "/gallery" },
    { label: "Shop", to: "/shop" },
    { label: "Learn", to: "/learn" },
    { label: "Community", to: "/community" },
    { label: "Visit", to: "/visit" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg = darkMode
    ? scrolled ? "bg-[#1a0e0a]/95 shadow-lg shadow-black/40" : "bg-[#1a0e0a]/80 backdrop-blur-sm"
    : scrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm shadow-md";

  const textColor = darkMode ? "text-orange-100" : "text-gray-700";
  const hoverColor = darkMode ? "hover:text-orange-400" : "hover:text-red-600";
  const lineColor = darkMode ? "bg-orange-400" : "bg-red-600";
  const logoColor = darkMode ? "text-orange-400" : "text-red-600";
  const activeColor = darkMode ? "text-orange-400" : "text-red-600";

  return (
    <>
    {/* Skip to main content — visible on focus for keyboard users */}
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-white focus:text-red-700 focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-600"
    >
      Skip to main content
    </a>

    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/">
            <motion.div whileHover={{ scale: 1.05 }} className={`text-2xl cursor-pointer ${logoColor}`}>
              Maasai
            </motion.div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-7">
            {navItems.map((item) => {
              const active = pathname === item.to;
              return (
                <Link key={item.to} to={item.to}>
                  <motion.span
                    whileHover={{ scale: 1.08 }}
                    className={`inline-block ${active ? activeColor : textColor} ${hoverColor} transition-colors relative group text-sm`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-0.5 ${lineColor} transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </motion.span>
                </Link>
              );
            })}

            {/* Search button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onOpenSearch}
              aria-label="Open search"
              className={`p-1.5 rounded-full transition-colors ${darkMode ? "text-orange-200 hover:text-orange-400" : "text-gray-600 hover:text-red-600"}`}
            >
              <Search size={18} />
            </motion.button>

            {/* Dark mode toggle */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.1 }}
              onClick={onToggleDark}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${darkMode ? "bg-orange-500" : "bg-gray-300"}`}
              aria-label="Toggle dark mode"
            >
              <motion.div
                animate={{ x: darkMode ? 24 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow flex items-center justify-center"
              >
                {darkMode
                  ? <Moon className="w-3 h-3 text-orange-500" />
                  : <Sun className="w-3 h-3 text-yellow-500" />}
              </motion.div>
            </motion.button>
          </div>

          {/* Mobile: search + toggle + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onOpenSearch}
              aria-label="Open search"
              className={`p-1 ${textColor}`}
            >
              <Search size={20} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={onToggleDark}
              aria-label="Toggle dark mode"
              className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${darkMode ? "bg-orange-500" : "bg-gray-300"}`}
            >
              <motion.div
                animate={{ x: darkMode ? 20 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow flex items-center justify-center"
              >
                {darkMode ? <Moon className="w-2.5 h-2.5 text-orange-500" /> : <Sun className="w-2.5 h-2.5 text-yellow-500" />}
              </motion.div>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen
                ? <X size={24} className={textColor} />
                : <Menu size={24} className={textColor} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
              id="mobile-menu"
            >
              <div className="pb-4">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      to={item.to}
                      className={`block py-2.5 ${pathname === item.to ? activeColor : textColor} ${hoverColor} transition-colors border-b ${darkMode ? "border-orange-900/30" : "border-gray-100"}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
    </>
  );
}
