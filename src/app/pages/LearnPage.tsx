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
      eyebrow="Chapter Three"
      title="Learn"
      description="Speak a little Maa, hear the songs, and explore Maasai food traditions."
      gradient="from-blue-800 via-indigo-700 to-purple-700"
      sections={sections}
    >
      <LanguageLearning />
      <MusicPlayer />
      <RecipeBook />
    </PageShell>
  );
}
