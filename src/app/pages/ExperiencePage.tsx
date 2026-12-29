import { PageShell, RailAnchor } from "../components/layout/PageShell";
import { VillageTour } from "../components/VillageTour";
import { VideoSection } from "../components/VideoSection";
import { TraditionalGames } from "../components/TraditionalGames";
import { InteractiveMap } from "../components/InteractiveMap";
import { Workshops } from "../components/Workshops";

const sections = [
  { id: "village-tour", label: "Village Tour" },
  { id: "video", label: "Watch" },
  { id: "games", label: "Games & Sports" },
  { id: "map", label: "Where We Live" },
  { id: "workshops", label: "Workshops" },
];

export function ExperiencePage() {
  return (
    <PageShell
      layout="experience"
      eyebrow="Chapter Two"
      title="Experience"
      description="Walk through an enkang, watch the adumu, try the games, and find us on the map."
      headerImage={new URL("../../imports/twomenjumping.jpg", import.meta.url).href}
      headerImagePosition="50% 65%"
      headerCompanions={[
        new URL("../../imports/villageroundboma.jpg", import.meta.url).href,
        new URL("../../imports/boys.jpg", import.meta.url).href,
      ]}
      sections={sections}
    >
      <VillageTour />
      <RailAnchor id="video"><VideoSection /></RailAnchor>
      <TraditionalGames />
      <RailAnchor id="map"><InteractiveMap /></RailAnchor>
      <Workshops />
    </PageShell>
  );
}
