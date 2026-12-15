import Gallery from "@/components/Gallery";
import { Cta, JsonLd, PageHero } from "@/components/ui";
import { pageJsonLd, pageMeta } from "@/lib/seo";

const META = {
  title: "Gallery — Yaa Creations",
  description: "Celebrations, team outings and milestones at Yaa Creations.",
  path: "/gallery/",
};
export const metadata = pageMeta(META);

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ type: "CollectionPage", path: META.path, name: META.title, description: META.description, crumb: "Gallery" })} />

      <PageHero
        title={<>Life at <span className="hl">Yaa Creations</span></>}
        crumb="Gallery"
        lead="Celebrations, milestones and everyday moments with the people who build our software."
      />

      <Gallery />

      <Cta
        title="Want to join our team?"
        text="We're always looking for passionate engineers and designers. Send your profile to hr@yaacreations.com."
      />
    </>
  );
}
