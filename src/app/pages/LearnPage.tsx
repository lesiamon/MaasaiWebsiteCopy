import { PageShell } from "../components/layout/PageShell";
import { LanguageLearning } from "../components/LanguageLearning";
import { MusicPlayer } from "../components/MusicPlayer";
import { RecipeBook } from "../components/RecipeBook";

const sections = [
  { id: "language", label: "Speak Maa" },
  { id: "music", label: "Music" },
  { id: "recipes", label: "Food Traditions" },
];

export function LearnPage() {
  return (
    <PageShell
      layout="learn"
      eyebrow="Chapter Three"
      title="Learn"
      description="Speak a little Maa, hear the songs, and explore Maasai food traditions."
      headerImage={new URL("../../imports/herograndma.jpg", import.meta.url).href}
      headerImagePosition="50% 42%"
      headerCompanions={[
        new URL("../../imports/circlehands.jpg", import.meta.url).href,
        new URL("../../assets/food-traditions/cultured-milk.avif", import.meta.url).href,
      ]}
      sections={sections}
    >
      <LanguageLearning />
      <MusicPlayer />
      <RecipeBook />
    </PageShell>
  );
}
