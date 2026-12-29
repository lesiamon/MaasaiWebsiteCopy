import { PageShell, RailAnchor } from "../components/layout/PageShell";
import { About } from "../components/About";
import { Culture } from "../components/Culture";
import { Timeline } from "../components/Timeline";
import { CattleCulture } from "../components/CattleCulture";
import { Lifestyle } from "../components/Lifestyle";
import { Stories } from "../components/Stories";

const sections = [
  { id: "about", label: "Who We Are" },
  { id: "culture", label: "Traditions" },
  { id: "timeline", label: "History" },
  { id: "cattle", label: "Cattle Culture" },
  { id: "lifestyle", label: "Daily Life" },
  { id: "stories", label: "Stories" },
];

export function CulturePage() {
  return (
    <PageShell
      layout="culture"
      eyebrow="Chapter One"
      title="Culture & History"
      description="From origin stories on the Nile to the age-set system that still shapes a Maasai life today."
      headerImage={new URL("../../imports/boys.jpg", import.meta.url).href}
      headerImagePosition="50% 36%"
      headerCompanions={[
        new URL("../../imports/herograndma.jpg", import.meta.url).href,
        new URL("../../imports/cattle.webp", import.meta.url).href,
      ]}
      sections={sections}
    >
      <About />
      <Culture />
      <RailAnchor id="timeline"><Timeline /></RailAnchor>
      <CattleCulture />
      <Lifestyle />
      <Stories />
    </PageShell>
  );
}
