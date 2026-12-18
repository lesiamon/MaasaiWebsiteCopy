import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Stats } from "./components/Stats";
import { Culture } from "./components/Culture";
import { Lifestyle } from "./components/Lifestyle";
import { Timeline } from "./components/Timeline";
import { Gallery } from "./components/Gallery";
import { VideoSection } from "./components/VideoSection";
import { InteractiveMap } from "./components/InteractiveMap";
import { Testimonials } from "./components/Testimonials";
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
        <Lifestyle />
        <VideoSection />
        <Gallery />
        <InteractiveMap />
        <Testimonials />
        <Newsletter />
        <Visit />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
