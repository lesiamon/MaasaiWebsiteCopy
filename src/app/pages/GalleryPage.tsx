import { PageShell } from "../components/layout/PageShell";
import { Gallery } from "../components/Gallery";
import { PhotoContest } from "../components/PhotoContest";

const sections = [
  { id: "gallery", label: "Gallery" },
  { id: "photo-contest", label: "Photo Contest" },
];

export function GalleryPage() {
  return (
    <PageShell
      layout="gallery"
      eyebrow="In Pictures"
      title="Gallery"
      description="Portraits, ceremonies and landscapes from across Maasailand."
      headerImage={new URL("../../imports/happylady.jpg", import.meta.url).href}
      headerImagePosition="50% 46%"
      headerCompanions={[
        new URL("../../imports/twomenjumping.jpg", import.meta.url).href,
        new URL("../../imports/villagesunset.jpg", import.meta.url).href,
      ]}
      sections={sections}
    >
      <Gallery />
      <PhotoContest />
    </PageShell>
  );
}
