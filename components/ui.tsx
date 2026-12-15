import type { CSSProperties, ReactNode } from "react";
import Icon from "./Icon";
import TLink from "./TLink";
import { PHONE } from "@/lib/site";

/** Animated dark backdrop shared by the hero, inner page heroes, stats and CTA. */
export function HeroBg() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <i className="blob b1"></i><i className="blob b2"></i><i className="blob b3"></i>
      <div className="grid-lines"></div>
    </div>
  );
}

/** Seamless looping strip: the content is repeated n times and the track slides by one copy. */
export function Marquee({ children, n = 2, className }: { children: ReactNode; n?: number; className?: string }) {
  return (
    <div className={"marquee" + (className ? " " + className : "")} style={{ "--n": n } as CSSProperties}>
      <div className="marquee-track">
        {Array.from({ length: n }, (_, i) => (
          <div className="marquee-group" aria-hidden={i > 0 ? true : undefined} key={i}>{children}</div>
        ))}
      </div>
    </div>
  );
}

export function PageHero({ title, crumb, lead }: { title: ReactNode; crumb: string; lead: string }) {
  return (
    <section className="page-hero">
      <HeroBg />
      <div className="container">
        <div className="crumbs"><TLink href="/">Home</TLink><i>/</i><span>{crumb}</span></div>
        <h1><span className="line"><span>{title}</span></span></h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}

export function Cta({
  title = "Let's build something great together",
  text = "Tell us about your idea — we'll get back within one business day with a clear plan and estimate.",
}: { title?: string; text?: string }) {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="cta reveal reveal-zoom">
          <HeroBg />
          <div><h2>{title}</h2><p>{text}</p></div>
          <div className="actions">
            <TLink href="/contact/" className="btn btn-accent" data-magnetic="">Start With a Brief <Icon name="arrow" /></TLink>
            <a href={`tel:${PHONE}`} className="btn btn-glass" data-magnetic=""><Icon name="phone" /> Call Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Structured data for search engines. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
