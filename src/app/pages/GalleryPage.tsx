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
      eyebrow="In Pictures"
      title="Gallery"
      description="Portraits, ceremonies and landscapes from across Maasailand."
      gradient="from-purple-800 via-fuchsia-700 to-pink-600"
      sections={sections}
    >
      <Gallery />
      <PhotoContest />
    </PageShell>
  );
}
