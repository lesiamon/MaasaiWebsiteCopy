import { PageShell, RailAnchor } from "../components/layout/PageShell";
import { CulturalCalendar } from "../components/CulturalCalendar";
import { Testimonials } from "../components/Testimonials";
import { Support } from "../components/Support";
import { FAQ } from "../components/FAQ";
import { Newsletter } from "../components/Newsletter";

const sections = [
  { id: "calendar", label: "Calendar" },
  { id: "testimonials", label: "Voices" },
  { id: "support", label: "Support Us" },
  { id: "faq", label: "FAQ" },
  { id: "newsletter", label: "Newsletter" },
];

export function CommunityPage() {
  return (
    <PageShell
      eyebrow="Get Involved"
      title="Community"
      description="Ceremonies through the year, voices from visitors, and ways to give back."
      gradient="from-emerald-800 via-teal-700 to-cyan-700"
      sections={sections}
    >
      <CulturalCalendar />
      <RailAnchor id="testimonials"><Testimonials /></RailAnchor>
      <Support />
      <FAQ />
      <RailAnchor id="newsletter"><Newsletter /></RailAnchor>
    </PageShell>
  );
}
