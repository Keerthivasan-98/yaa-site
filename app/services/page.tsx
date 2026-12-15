import Icon from "@/components/Icon";
import TLink from "@/components/TLink";
import { Cta, JsonLd, PageHero } from "@/components/ui";
import { ORG_ID, absoluteUrl, pageJsonLd, pageMeta } from "@/lib/seo";
import { SERVICES, SERVICE_DETAIL } from "@/lib/site";

const META = {
  title: "Software Development Services — Yaa Creations",
  description:
    "Custom software, mobile apps, web applications, UI/UX design, maintenance, staff augmentation and AI/ML development by Yaa Creations.",
  path: "/services/",
};
export const metadata = pageMeta(META);

const servicesLd = {
  "@type": "ItemList",
  name: "Yaa Creations services",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.name,
      description: SERVICE_DETAIL[s.id].text,
      url: absoluteUrl(`/services/#${s.id}`),
      provider: { "@id": ORG_ID },
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ path: META.path, name: META.title, description: META.description, crumb: "Services", extra: [servicesLd] })} />

      <PageHero
        title={<>Our <span className="hl">Services</span></>}
        crumb="Services"
        lead="End-to-end software development services — designed, built and supported by one dedicated team."
      />

      <section className="section">
        <div className="container split">
          <div className="photo-frame reveal reveal-left"><img src="/assets/img/tech.jpg" alt="Connected digital technology services" loading="lazy" width={1400} height={933} data-parallax="0.06" /></div>
          <div className="reveal reveal-right">
            <span className="eyebrow">What We Do</span>
            <h2>One team for your <span className="hl">entire product</span> journey</h2>
            <p>From strategy and design to development, launch and long-term support, Yaa Creations covers every stage, so you get one accountable partner instead of many vendors.</p>
            <ul className="checklist"><li>Healthcare, finance, retail &amp; banking expertise</li><li>AI &amp; machine learning built in where it adds value</li><li>Transparent communication and fast delivery</li></ul>
          </div>
        </div>
      </section>

      <section className="section-sm bg-soft">
        <div className="container">
          <div className="grid g-4">
            {SERVICES.map((s, i) => (
              <a href={`#${s.id}`} className={"card reveal" + (i % 2 ? " warm" : "")} key={s.id}><div className="ic"><Icon name={s.icon} /></div><h3>{s.name}</h3><p>{s.desc}</p></a>
            ))}
            <TLink href="/contact/" className="card warm reveal" style={{ background: "var(--orange-50)" }}><div className="ic"><Icon name="arrow" /></div><h3>Not sure where to start?</h3><p>Talk to us — we&apos;ll recommend the right approach.</p></TLink>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {SERVICES.map((s, i) => (
            <div className="svc" id={s.id} key={s.id}>
              <div className="svc-art reveal reveal-zoom"><div className="big"><Icon name={s.icon} /></div></div>
              <div className="reveal">
                <span className="num">SERVICE 0{i + 1}</span>
                <h2>{s.name}</h2>
                <p>{SERVICE_DETAIL[s.id].text}</p>
                <ul className="checklist">{SERVICE_DETAIL[s.id].features.map((f) => <li key={f}>{f}</li>)}</ul>
                <TLink href="/contact/" className="btn btn-primary">Discuss Your Project <Icon name="arrow" /></TLink>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
