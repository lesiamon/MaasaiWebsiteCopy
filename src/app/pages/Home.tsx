import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import { BentoHub } from "../components/BentoHub";
import { Newsletter } from "../components/Newsletter";

export function Home() {
  return (
    <>
      <Hero />
      <BentoHub />
      <Stats />
      <Newsletter />
    </>
  );
}
