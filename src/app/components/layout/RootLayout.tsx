import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { Toaster } from "sonner";
import { Navigation } from "../Navigation";
import { Footer } from "../Footer";
import { ScrollToTop } from "../ScrollToTop";
import { LoadingScreen } from "../LoadingScreen";
import { useTheme } from "../../theme";

export function RootLayout() {
  const { darkMode, toggleDark } = useTheme();
  const [loading, setLoading] = useState(() => window.location.pathname === "/");
  const { pathname, hash } = useLocation();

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
        <Navigation darkMode={darkMode} onToggleDark={toggleDark} />
        <main>
          <Outlet />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}
