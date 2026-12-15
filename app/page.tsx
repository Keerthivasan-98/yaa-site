import type { CSSProperties } from "react";
import Icon from "@/components/Icon";
import TLink from "@/components/TLink";
import { Cta, HeroBg, JsonLd, Marquee } from "@/components/ui";
import { AllProductsTile, FounderSection, PressSection, ProductTile, TechSection } from "@/components/sections";
import { pageJsonLd } from "@/lib/seo";
import { ET_URL, PRODUCTS, SERVICES, TOI_URL } from "@/lib/site";

// Title, description and social cards for the home page come from app/layout.tsx.

const STEPS = [
  ["Discover", "We learn your goals, users and constraints, then agree on a clear scope."],
  ["Design", "We map the flows and build clickable UI/UX prototypes before any code."],
  ["Develop", "We build in agile sprints, with demos and updates every week."],
  ["Deliver & Support", "A smooth launch, followed by ongoing care, monitoring and improvement."],
];

const BAND = ["Custom Software", "Mobile Apps", "Web Platforms", "UI/UX Design", "AI & ML", "Staff Augmentation"];

const angle = (deg: number) => ({ "--a": `${deg}deg` }) as CSSProperties;
const line = (i: number) => ({ "--i": i }) as CSSProperties;

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/",
          name: "Yaa Creations — AI-Driven Custom Software Development Company",
          description:
            "Yaa Creations builds AI-driven custom software, mobile apps and web applications for healthcare, finance, retail and more. Since 2019.",
        })}
      />

      <section className="hero">
        <HeroBg />
        <div className="container hero-grid">
          <div className="hero-copy">
            <a href="#press" className="news-chip"><Icon name="news" /><span>Featured in <b>The Times of India</b> &amp; <b>The Economic Times</b></span><Icon name="arrow" /></a>
            <h1 className="hero-title">
              <span className="line" style={line(0)}><span>Smart software,</span></span>{" "}
              <span className="line" style={line(1)}><span><em>built to grow</em></span></span>{" "}
              <span className="line" style={line(2)}><span>your <span className="rotator" data-words="business,clinic,team,store,venue"><span className="w">business</span></span>.</span></span>
            </h1>
            <p className="lead">Yaa Creations builds AI-driven custom software and our own products. Our 26-member team works from Namakkal, Tamil Nadu, for clients in seven countries.</p>
            <div className="hero-actions">
              <TLink href="/contact/" className="btn btn-accent" data-magnetic="">Start a Project <Icon name="arrow" /></TLink>
              <TLink href="/products/" className="btn btn-glass" data-magnetic="">Explore Our Products</TLink>
            </div>
            <p className="hero-note"><i className="pulse"></i>Building software from Namakkal since 2019</p>
          </div>
          <div className="orbit-wrap">
            <div className="orbit">
              <div className="ring r3"></div><div className="ring r2"></div><div className="ring r1"></div>
              <div className="track rev" aria-hidden="true">
                {SERVICES.slice(0, 6).map((s, i) => (
                  <div className="node" style={angle(i * 60)} key={s.id}><span className="snode"><Icon name={s.icon} /></span></div>
                ))}
              </div>
              <div className="track">
                {PRODUCTS.map((p, i) => (
                  <div className="node" style={angle((360 / PRODUCTS.length) * i - 90)} key={p.id}>
                    <TLink href={`/products/#${p.id}`} className={`pnode pn-${p.tint}`} aria-label={p.name}><span className="pi"><Icon name={p.icon} /></span><b>{p.name}</b></TLink>
                  </div>
                ))}
              </div>
              <div className="core"><img src="/assets/img/logo.png" alt="Yaa Creations" width={400} height={125} /></div>
              <div className="fcard f1"><span className="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div><b>100+</b><small>Projects delivered</small></div></div>
              <div className="fcard f2"><span className="fi"><Icon name="globe" /></span><div><b>7 countries</b><small>Clients worldwide</small></div></div>
            </div>
          </div>
        </div>
        <a href="#products" className="scroll-cue" aria-label="Scroll to our products"><span></span></a>
      </section>

      <section className="press-strip">
        <div className="container">
          <p className="ps-label">As featured in</p>
          <div className="ps-logos">
            <a href={TOI_URL} target="_blank" rel="noopener" className="pub serif">The Times of India</a>
            <a href={ET_URL} target="_blank" rel="noopener" className="pub serif">The Economic Times</a>
          </div>
          <div className="ps-stats">
            <span><b data-count="26">26</b> team members</span>
            <span><b data-count="7">7</b> countries</span>
            <span><b data-count="100" data-suffix="+">100+</b> projects</span>
            <span><b data-count={PRODUCTS.length}>{PRODUCTS.length}</b> products</span>
          </div>
        </div>
      </section>

      <section className="section" id="products">
        <div className="container">
          <div className="head-row reveal">
            <div><span className="eyebrow">Our Products</span><h2>Products built <span className="hl">in-house.</span></h2><p>Platforms we designed, built and run ourselves, ready for your business today.</p></div>
          </div>
          <div className="grid g-4 ptiles">
            {PRODUCTS.map((p) => <ProductTile p={p} key={p.id} />)}
            <AllProductsTile count={PRODUCTS.length} />
          </div>
        </div>
      </section>

      <div className="band" aria-hidden="true">
        <Marquee n={3}>
          {BAND.map((t) => [<span key={t}>{t}</span>, <i key={t + "-s"}>✦</i>])}
        </Marquee>
      </div>

      <section className="section bg-soft">
        <div className="container">
          <div className="head-row reveal">
            <div><span className="eyebrow">Services</span><h2>What we build <span className="hl">for you.</span></h2><p>End-to-end software services, from the first idea to long-term support.</p></div>
            <TLink href="/services/" className="link-arrow">View all services <Icon name="ext" /></TLink>
          </div>
          <div className="grid g-3">
            {SERVICES.slice(0, 6).map((s, i) => (
              <TLink href={`/services/#${s.id}`} className={"card reveal" + (i % 2 ? " warm" : "")} key={s.id}>
                <span className="card-num">0{i + 1}</span>
                <div className="ic"><Icon name={s.icon} /></div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <span className="more">Learn more <Icon name="arrow" /></span>
              </TLink>
            ))}
          </div>
        </div>
      </section>

      <FounderSection />

      <section className="section bg-warm">
        <div className="container split split-top">
          <div className="reveal reveal-left sticky-col">
            <span className="eyebrow">How We Work</span>
            <h2>The most practical way <span className="hl">to build software.</span></h2>
            <p>Every project follows the same proven four-step process, so you always know what&apos;s next, what it costs and when it ships.</p>
            <TLink href="/contact/" className="btn btn-dark">Start With a Brief <Icon name="arrow" /></TLink>
          </div>
          <div className="timeline">
            <i className="tl-fill" aria-hidden="true"></i>
            {STEPS.map(([t, d], i) => (
              <div className="step-card reveal reveal-right" key={t}><div className="sn"><small>STEP</small><b>0{i + 1}</b></div><div><h3>{t}</h3><p>{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section stats">
        <HeroBg />
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Achievements</span>
            <h2>Numbers that <span className="hl">speak for us</span></h2>
          </div>
          <div className="grid g-4">
            <div className="stat reveal"><b data-count="100" data-suffix="+">100+</b><span>Projects delivered</span></div>
            <div className="stat reveal"><b data-count="26" data-suffix="">26</b><span>Team members</span></div>
            <div className="stat reveal"><b data-count="7" data-suffix="">7</b><span>Countries with clients</span></div>
            <div className="stat reveal"><b data-count="95" data-suffix="%">95%</b><span>Client satisfaction</span></div>
          </div>
        </div>
      </section>

      <TechSection />

      <PressSection />

      <Cta
        title="What's the one digital solution your business needs right now?"
        text="Every business is different, and your software should be too. Share your challenge and we'll shape a solution around it."
      />
    </>
  );
}
