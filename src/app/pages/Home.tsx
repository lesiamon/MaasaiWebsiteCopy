import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import { BentoHub } from "../components/BentoHub";
import { Newsletter } from "../components/Newsletter";
import { PageHead } from "../components/PageHead";

export function Home() {
  return (
    <>
      <PageHead
        title="Maasai Cultural Heritage"
        description="Explore Maasai culture, traditions, language, music, beadwork, and the living heritage of East Africa's most iconic people."
      />
      <Hero />
      <BentoHub />
      <Stats />
      <Newsletter />
    </>
  );
}
