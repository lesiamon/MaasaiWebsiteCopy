import { useState, useEffect } from "react";
import { AdminLogin } from "./components/admin/AdminLogin";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { api } from "./components/admin/api";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Stats } from "./components/Stats";
import { Culture } from "./components/Culture";
import { Lifestyle } from "./components/Lifestyle";
import { Timeline } from "./components/Timeline";
import { Gallery } from "./components/Gallery";
import { BeadworkShop } from "./components/BeadworkShop";
import { VideoSection } from "./components/VideoSection";
import { InteractiveMap } from "./components/InteractiveMap";
import { Testimonials } from "./components/Testimonials";
import { BookShop } from "./components/BookShop";
import { LanguageLearning } from "./components/LanguageLearning";
import { MusicPlayer } from "./components/MusicPlayer";
import { CattleCulture } from "./components/CattleCulture";
import { CulturalCalendar } from "./components/CulturalCalendar";
import { VillageTour } from "./components/VillageTour";
import { TraditionalGames } from "./components/TraditionalGames";
import { Stories } from "./components/Stories";
import { Support } from "./components/Support";
import { Workshops } from "./components/Workshops";
import { FAQ } from "./components/FAQ";
import { Recipes } from "./components/Recipes";
import { PhotoContest } from "./components/PhotoContest";
import { Newsletter } from "./components/Newsletter";
import { Visit } from "./components/Visit";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { Toaster } from "sonner";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(false);

  // Apply dark class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Detect /admin route
  useEffect(() => {
    const path = window.location.pathname;
    if (path === "/admin" || path.startsWith("/admin")) {
      setIsAdmin(true);
      setLoading(false);
      setCheckingAuth(true);
      api.verify().then(res => {
        if (res.valid) setAdminAuthed(true);
      }).catch(() => {}).finally(() => setCheckingAuth(false));
    }
  }, []);

  // Admin panel
  if (isAdmin) {
    if (checkingAuth) return (
      <div className="min-h-screen bg-red-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
    if (!adminAuthed) return <AdminLogin onLogin={() => setAdminAuthed(true)} />;
    return <AdminDashboard onLogout={() => setAdminAuthed(false)} />;
  }

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      <div className={`min-h-screen transition-colors duration-500 ${darkMode ? "bg-[#1a0e0a]" : "bg-white"}`}>
        <Toaster position="top-right" richColors />
        <Navigation darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />
        <main>
          <Hero />
          <About />
          <Stats />
          <Culture />
          <Timeline />
          <CattleCulture />
          <Lifestyle />
          <VideoSection />
          <VillageTour />
          <TraditionalGames />
          <Gallery />
          <BeadworkShop />
          <LanguageLearning />
          <MusicPlayer />
          <CulturalCalendar />
          <Stories />
          <InteractiveMap />
          <Testimonials />
          <BookShop />
          <Recipes />
          <Workshops />
          <Support />
          <PhotoContest />
          <FAQ />
          <Newsletter />
          <Visit />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}
