import fs from "node:fs";
import path from "node:path";
import Icon from "./Icon";
import TLink from "./TLink";
import { Marquee } from "./ui";
import { ET_URL, FOUNDER_LI, TOI_URL, type Product } from "@/lib/site";

/* ---------- Products ---------- */
function ProductMark({ p }: { p: Product }) {
  if (p.logo) return <img src={p.logo} alt={`${p.name} logo`} loading="lazy" width={772} height={324} />;
  return <span className="wordmark"><span className="wm-ic"><Icon name={p.icon} /></span>{p.name}</span>;
}

export function ProductCard({ p, big = false }: { p: Product; big?: boolean }) {
  const ext = p.url.startsWith("http");
  const chips = big ? p.features : p.features.slice(0, 4);
  return (
    <article className={`showcase tint-${p.tint} reveal`} id={p.id} data-tilt="">
      <div className="sc-head">
        <span className="pill"><Icon name={p.icon} /> {p.category}</span>
        {p.status && <span className={"status " + (p.status === "Live" ? "live" : "soon")}>{p.status}</span>}
      </div>
      <div className="sc-mark"><ProductMark p={p} /></div>
      <h3>{p.tagline}</h3>
      <p>{p.desc}</p>
      {chips.length > 0 && <ul className="chips">{chips.map((f) => <li key={f}>{f}</li>)}</ul>}
      <div className="sc-foot">
        {ext ? (
          <>
            <a href={p.url} target="_blank" rel="noopener" className="btn btn-dark">{p.cta} <Icon name="ext" /></a>
            <span className="sc-url">{p.url.split("//")[1].replace(/^\/+|\/+$/g, "").replace("www.", "")}</span>
          </>
        ) : (
          <TLink href={p.url} className="btn btn-dark">{p.cta} <Icon name="arrow" /></TLink>
        )}
      </div>
    </article>
  );
}

/** Compact product tile for the home page; the full card lives on /products/. */
export function ProductTile({ p }: { p: Product }) {
  return (
    <TLink href={`/products/#${p.id}`} className={`showcase ptile tint-${p.tint} reveal`} data-tilt="">
      <div className="pt-head">
        <span className="wm-ic"><Icon name={p.icon} /></span>
        {p.status && <span className={"status " + (p.status === "Live" ? "live" : "soon")}>{p.status}</span>}
      </div>
      <h3>{p.name}</h3>
      <span className="pt-cat">{p.category}</span>
      <p>{p.tagline}</p>
      <span className="more">View product <Icon name="arrow" /></span>
    </TLink>
  );
}

export function AllProductsTile({ count }: { count: number }) {
  return (
    <TLink href="/products/" className="showcase ptile ptile-all reveal" data-tilt="">
      <div className="pt-head"><span className="wm-ic"><Icon name="spark" /></span></div>
      <h3>All {count} products</h3>
      <p>Features, links and demos for every platform, on one page.</p>
      <span className="more">Explore all products <Icon name="arrow" /></span>
    </TLink>
  );
}

/* ---------- Founder ---------- */
function FounderPhoto() {
  // The photo is public/assets/img/founder.jpg or founder.png (a cut-out PNG sits on the blue backdrop).
  // With neither file present, the "EA" placeholder shows instead.
  const file = ["founder.jpg", "founder.png"].find((f) => fs.existsSync(path.join(process.cwd(), "public", "assets", "img", f)));
  if (file) {
    return <img src={`/assets/img/${file}`} alt="Eswaran Arumugam, Founder of Yaa Creations" loading="lazy" />;
  }
  return <div className="monogram" role="img" aria-label="Eswaran Arumugam">EA</div>;
}

export function FounderSection({ bg = "" }: { bg?: string }) {
  return (
    <section className={`section ${bg}`} id="founder">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Our Founder</span>
          <h2>From a farming village to clients in <span className="hl">seven countries</span></h2>
        </div>
        <div className="letter reveal reveal-zoom">
          <div className="letter-text">
            <p className="letter-hello">The story behind Yaa Creations</p>
            <p><strong>Eswaran Arumugam</strong> is a farmer&apos;s son from a small village in Tamil Nadu. He grew up watching his village&apos;s fortunes rise and fall with farming.</p>
            <p>After a nine-year IT career in Chennai, he came home to build something of his own. He started <strong>Yaa Creations</strong> with just <strong>two laptops</strong> and a belief that world-class software can be built from a small town.</p>
            <p>Today the Namakkal-based company has a <strong>26-member team</strong>, clients in <strong>seven countries</strong>, <strong>₹1.5 crore</strong> in annual project revenue, and seven in-house products.</p>
            <div className="sign">
              <b>Eswaran Arumugam</b>
              <span>Founder, Yaa Creations</span>
              <a href={FOUNDER_LI} target="_blank" rel="noopener" className="sign-li"><Icon name="li" /> Connect on LinkedIn</a>
            </div>
          </div>
          <div className="letter-art" aria-hidden="false">
            <div className="stamp" aria-hidden="true"><span>YAA CREATIONS</span><b><Icon name="spark" /></b><span>RASIPURAM · 2019</span></div>
            <div className="lines" aria-hidden="true"><i></i><i></i><i></i></div>
            <figure className="polaroid"><FounderPhoto /><figcaption>Eswaran Arumugam</figcaption></figure>
            <div className="press-mini">
              <a href={TOI_URL} target="_blank" rel="noopener"><span className="pub serif">The Times of India</span><Icon name="ext" /></a>
              <a href={ET_URL} target="_blank" rel="noopener"><span className="pub serif">The Economic Times</span><Icon name="ext" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Press ---------- */
export function PressSection({ bg = "bg-warm" }: { bg?: string }) {
  return (
    <section className={`section ${bg}`} id="press">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">In the News</span>
          <h2>Our story, <span className="hl-o">in the headlines</span></h2>
          <p>National media have covered how Yaa Creations grew from two laptops into a global software company.</p>
        </div>
        <div className="grid g-2">
          <a className="press-card reveal" href={TOI_URL} target="_blank" rel="noopener">
            <span className="pub serif">The Times of India</span>
            <h3>A farmer&apos;s son built a Namakkal software company with 26 employees and clients in seven countries.</h3>
            <span className="more">Read on Times of India <Icon name="ext" /></span>
          </a>
          <a className="press-card reveal" href={ET_URL} target="_blank" rel="noopener">
            <span className="pub serif">The Economic Times</span>
            <h3>After a nine-year Chennai IT career, he started with two laptops and built a ₹1.5 crore software business.</h3>
            <span className="more">Read on Economic Times <Icon name="ext" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Technology stack ---------- */
const TECH: string[][] = [
  ["React", "Angular", ".NET", "Node.js"], // Frameworks
  ["AWS", "Azure", "Google Cloud"], // Cloud
  ["React Native", "Flutter"], // Mobile
  ["MySQL", "MongoDB", "PostgreSQL"], // Databases
  ["Java", "Python", "PHP", "JavaScript", "C#"], // Languages
];

function Chips({ groups }: { groups: string[][] }) {
  return (
    <>
      {groups.flat().map((t) => (
        <div className="chip" key={t}><i>{t[0] === "." ? "NET" : t.slice(0, 2).toUpperCase()}</i>{t}</div>
      ))}
    </>
  );
}

export function TechSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Technology Stack</span>
          <h2>Modern tools for <span className="hl">future-ready</span> software</h2>
          <p>A robust, versatile stack that lets us deliver scalable and secure solutions on any platform.</p>
        </div>
        <div className="tech-rows reveal">
          <Marquee n={3}><Chips groups={TECH.slice(0, 3)} /></Marquee>
          <Marquee n={3} className="rev"><Chips groups={TECH.slice(3)} /></Marquee>
        </div>
      </div>
    </section>
  );
}
