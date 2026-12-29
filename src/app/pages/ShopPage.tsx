import { PageShell } from "../components/layout/PageShell";
import { BeadworkShop } from "../components/BeadworkShop";
import { BookShop } from "../components/BookShop";

const sections = [
  { id: "beadwork", label: "Beadwork" },
  { id: "books", label: "Books" },
];

export function ShopPage() {
  return (
    <PageShell
      eyebrow="Support Artisans"
      title="Shop"
      description="Browse handmade beadwork and books, priced in Kenyan shillings. Online ordering is coming soon."
      headerImage={new URL("../../imports/beadwork.webp", import.meta.url).href}
      headerImagePosition="50% 56%"
      sections={sections}
    >
      <BeadworkShop />
      <BookShop />
    </PageShell>
  );
}
