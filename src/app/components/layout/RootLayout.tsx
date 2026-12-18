import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { Toaster } from "sonner";
import { Navigation } from "../Navigation";
import { Footer } from "../Footer";
import { ScrollToTop } from "../ScrollToTop";
import { LoadingScreen } from "../LoadingScreen";
import { SearchModal } from "../SearchModal";
import { useTheme } from "../../theme";

export function RootLayout() {
  const { darkMode, toggleDark } = useTheme();
  const [loading, setLoading] = useState(() => window.location.pathname === "/");
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // Keyboard shortcut: Cmd/Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(s => !s);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Reset scroll on navigation, or jump to the requested anchor.
  useEffect(() => {
    if (hash) {
      // The target section may mount a frame after navigation.
      const timer = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      <div className={`min-h-screen transition-colors duration-500 ${darkMode ? "bg-[#1a0e0a]" : "bg-white"}`}>
        <Toaster position="top-right" richColors />
        <Navigation darkMode={darkMode} onToggleDark={toggleDark} onOpenSearch={() => setSearchOpen(true)} />
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        <main id="main-content">
          <Outlet />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}
