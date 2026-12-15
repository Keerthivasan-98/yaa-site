import Icon from "@/components/Icon";
import TLink from "@/components/TLink";
import { Cta, JsonLd, PageHero } from "@/components/ui";
import { PressSection, ProductCard } from "@/components/sections";
import { absoluteUrl, pageJsonLd, pageMeta } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

const META = {
  title: "Our Products: YaaConnect, DocMötez, Doc DentQ, TurfyLock & More | Yaa Creations",
  description:
    "In-house products by Yaa Creations: YaaConnect HRMS, DocMötez clinic management, Doc DentQ dental software, TurfyLock turf booking, YaaCRM, AI Summary for hospital discharge summaries and Arudam AI.",
  path: "/products/",
};
export const metadata = pageMeta(META);

const productsLd = {
  "@type": "ItemList",
  name: "Yaa Creations products",
  itemListElement: PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    description: p.desc,
    url: p.url.startsWith("http") ? p.url : absoluteUrl(`/products/#${p.id}`),
  })),
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ type: "CollectionPage", path: META.path, name: META.title, description: META.description, crumb: "Products", extra: [productsLd] })} />

      <PageHero
        title={<>Our <span className="hl">Products</span></>}
        crumb="Products"
        lead="Seven platforms built in-house by Yaa Creations, for HR, healthcare, dental care, sports, customer management and AI."
      />

      <section className="section">
        <h2 className="sr-only">Our in-house products</h2>
        <div className="container"><div className="grid g-2">{PRODUCTS.map((p) => <ProductCard p={p} big key={p.id} />)}</div></div>
      </section>

      <section className="section bg-warm">
        <div className="container split">
          <div className="reveal reveal-left">
            <span className="eyebrow">Need Something Custom?</span>
            <h2>Love a product but need it <span className="hl">your way?</span></h2>
            <p>Every Yaa Creations product can be customised, white-labelled or integrated with your existing systems, by the same team that built it.</p>
            <ul className="checklist"><li>Custom modules &amp; workflows</li><li>Integration with your ERP, CRM or payment gateway</li><li>Dedicated onboarding &amp; support</li></ul>
            <TLink href="/contact/" className="btn btn-dark">Talk to Our Team <Icon name="arrow" /></TLink>
          </div>
          <div className="photo-frame reveal reveal-right"><img src="/assets/img/tech.jpg" alt="Connected digital products" loading="lazy" width={1400} height={933} data-parallax="0.06" /></div>
        </div>
      </section>

      <PressSection bg="" />

      <Cta />
    </>
  );
}
