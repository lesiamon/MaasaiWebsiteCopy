import { PageShell, RailAnchor } from "../components/layout/PageShell";
import { Visit } from "../components/Visit";
import { InteractiveMap } from "../components/InteractiveMap";
import { FAQ } from "../components/FAQ";

const sections = [
  { id: "visit", label: "Plan Your Trip" },
  { id: "map", label: "Where We Live" },
  { id: "faq", label: "FAQ" },
];

export function VisitPage() {
  return (
    <PageShell
      layout="visit"
      eyebrow="Come and See"
      title="Visit"
      description="When to travel, where to stay, and how to be a respectful guest in Maasailand."
      headerImage={new URL("../../imports/villageroundboma.jpg", import.meta.url).href}
      headerImagePosition="50% 58%"
      headerCompanions={[
        new URL("../../imports/middleofvillage.jpg", import.meta.url).href,
        new URL("../../imports/villagesunset.jpg", import.meta.url).href,
      ]}
      sections={sections}
    >
      <Visit />
      <RailAnchor id="map"><InteractiveMap /></RailAnchor>
      <FAQ />
    </PageShell>
  );
}
