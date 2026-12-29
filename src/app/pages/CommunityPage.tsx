import { PageShell, RailAnchor } from "../components/layout/PageShell";
import { CulturalCalendar } from "../components/CulturalCalendar";
import { Testimonials } from "../components/Testimonials";
import { Support } from "../components/Support";
import { FAQ } from "../components/FAQ";

const sections = [
  { id: "calendar", label: "Calendar" },
  { id: "testimonials", label: "Voices" },
  { id: "support", label: "Support Us" },
  { id: "faq", label: "FAQ" },
];

export function CommunityPage() {
  return (
    <PageShell
      layout="community"
      eyebrow="Get Involved"
      title="Community"
      description="Ceremonies through the year, voices from visitors, and ways to give back."
      headerImage={new URL("../../imports/circlehands.jpg", import.meta.url).href}
      headerImagePosition="50% 47%"
      headerCompanions={[
        new URL("../../imports/middleofvillage.jpg", import.meta.url).href,
        new URL("../../imports/mumandchild.jpg", import.meta.url).href,
      ]}
      sections={sections}
    >
      <CulturalCalendar />
      <RailAnchor id="testimonials"><Testimonials /></RailAnchor>
      <Support />
      <FAQ />
    </PageShell>
  );
}
