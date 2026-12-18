import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Culture } from "./components/Culture";
import { Lifestyle } from "./components/Lifestyle";
import { Gallery } from "./components/Gallery";
import { Visit } from "./components/Visit";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Culture />
        <Lifestyle />
        <Gallery />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
