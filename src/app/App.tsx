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
  return (
    <div className="min-h-screen">
      <Toaster position="top-right" richColors />
      <Navigation />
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
  );
}