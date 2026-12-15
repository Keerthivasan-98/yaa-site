import Icon, { type IconName } from "@/components/Icon";
import { Cta, JsonLd, PageHero } from "@/components/ui";
import { FounderSection, PressSection } from "@/components/sections";
import { pageJsonLd, pageMeta } from "@/lib/seo";

const META = {
  title: "About Us — Yaa Creations",
  description:
    "Learn about Yaa Creations: a custom software development company founded in 2019 serving healthcare, finance, retail and more.",
  path: "/about/",
};
export const metadata = pageMeta(META);

const INDUSTRIES: [IconName, string, string[]][] = [
  ["heart", "Healthcare", ["Telemedicine", "Patient Management"]],
  ["bank", "Finance", ["Mobile Banking", "Investment Platforms"]],
  ["cart", "Retail", ["E-commerce", "Customer Engagement"]],
  ["book", "Education", ["E-learning", "Student Management"]],
  ["truck", "Logistics", ["Tracking", "Fleet Management"]],
  ["hotel", "Hospitality", ["Booking", "Customer Service"]],
  ["home", "Real Estate", ["Property Listings", "Virtual Tours"]],
  ["ai", "Your Industry", ["Let's talk"]],
];

const APPROACH: [IconName, string, string][] = [
  ["target", "Deep industry understanding", "We learn your domain before we write a line of code."],
  ["zap", "Innovative problem-solving", "Creative, practical answers to complex challenges."],
  ["trend", "Business-aligned technology", "Every technical choice maps to a business objective."],
  ["ai", "Continuous evolution", "We keep pace with new tech so your product stays ahead."],
];

const WHY = [
  ["Proven track record", "Years of successful project deliveries."],
  ["Industry specialisation", "Deep domain knowledge across key sectors."],
  ["Innovation-driven", "Cutting-edge technology solutions."],
  ["Client-centric approach", "Collaborative and transparent engagement."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ type: "AboutPage", path: META.path, name: META.title, description: META.description, crumb: "About Us" })} />

      <PageHero
        title={<>About <span className="hl">Yaa Creations</span></>}
        crumb="About Us"
        lead="Started in 2019 with two laptops. Today a 26-member team in Namakkal builds software for clients in seven countries."
      />

      <section className="section">
        <div className="container split">
          <div className="reveal reveal-left">
            <span className="eyebrow">Our Story</span>
            <h2>Your <span className="hl">strategic technology</span> partner</h2>
            <p>Founded in 2019, Yaa Creations brings specialised experience in custom software development. We work closely with businesses to understand what slows them down — then design and build software that removes the friction.</p>
            <p>With a global mindset and a strong understanding of local market dynamics, our 26-member team serves clients in seven countries from our development centre in Rasipuram, Tamil Nadu.</p>
            <ul className="checklist">
              <li>Experienced software engineers &amp; creative UX/UI designers</li>
              <li>Cloud, infrastructure &amp; quality assurance specialists</li>
              <li>Project managers &amp; strategic business analysts</li>
            </ul>
          </div>
          <div
            className="visual-panel photo reveal reveal-right"
            style={{ backgroundImage: "linear-gradient(180deg,rgba(15,42,71,.25) 0%,rgba(15,42,71,.92) 75%),url('/assets/img/city.jpg')" }}
          >
            <div className="vp-year"><b>100+</b><small>Projects delivered</small></div>
            <h3>Commitment to excellence</h3>
            <p>We engineer digital experiences that drive business growth and lasting competitive advantage.</p>
            <div className="vp-badges"><span>Since 2019</span><span>7 Countries</span><span>95% Satisfaction</span></div>
          </div>
        </div>
      </section>

      <FounderSection bg="bg-warm" />

      <section className="section">
        <div className="container grid g-2">
          <div className="vm blue reveal reveal-left"><div className="ic"><Icon name="eye" /></div><h3>Our Vision</h3><p>To be the premier technology partner that transforms businesses through intelligent, innovative and strategic digital solutions.</p></div>
          <div className="vm orange reveal reveal-right"><div className="ic"><Icon name="target" /></div><h3>Our Mission</h3><p>To deliver exceptional software development services that turn business challenges into efficient, scalable digital solutions.</p></div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Industries</span>
            <h2>Industries we <span className="hl">serve</span></h2>
            <p>Domain expertise that helps us move faster and build the right thing.</p>
          </div>
          <div className="grid g-4">
            {INDUSTRIES.map(([icon, name, tags], i) => (
              <div className={"card industry reveal" + (i % 2 ? " warm" : "")} key={name}>
                <div className="ic"><Icon name={icon} /></div>
                <h3>{name}</h3>
                <div className="tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our Approach</span>
            <h2>A distinctive way of <span className="hl-o">working</span></h2>
          </div>
          <div className="grid g-4">
            {APPROACH.map(([icon, t, d], i) => (
              <div className={"card reveal" + (i % 2 ? " warm" : "")} key={t}><div className="ic"><Icon name={icon} /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">How It Works</span>
            <h2>From idea to launch in <span className="hl">four steps</span></h2>
          </div>
          <div className="grid g-4 steps">
            <div className="step reveal"><h3>Discover</h3><p>We understand your goals, users and constraints.</p></div>
            <div className="step reveal"><h3>Design</h3><p>We map flows and craft intuitive UI/UX prototypes.</p></div>
            <div className="step reveal"><h3>Develop</h3><p>Agile sprints with regular demos and clear updates.</p></div>
            <div className="step reveal"><h3>Deliver &amp; Support</h3><p>Smooth launch, then ongoing care and improvement.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Why Choose Us</span>
            <h2>Why choose <span className="hl">Yaa Creations</span></h2>
          </div>
          <div className="grid g-2">
            {WHY.map(([t, d], i) => (
              <div className="feature reveal" key={t}><div className="num">0{i + 1}</div><div><h3>{t}</h3><p>{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <PressSection />

      <Cta />
    </>
  );
}
