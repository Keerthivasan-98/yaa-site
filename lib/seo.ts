import type { Metadata } from "next";
import { EMAIL, ET_URL, FB, FOUNDER_LI, IG, LI, PHONE, SALES_EMAIL, SITE_NAME, SITE_TAGLINE, SITE_URL, TOI_URL } from "./site";

const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Yaa Creations — AI-driven custom software development company" };

/** Title, description, canonical URL and social cards for one page. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

const abs = (path: string) => SITE_URL + path;
export const ORG_ID = abs("/#organization");
export const WEBSITE_ID = abs("/#website");

/** Company + website description, included on every page. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: abs("/"),
      logo: { "@type": "ImageObject", url: abs("/assets/img/logo.png"), width: 400, height: 125 },
      image: abs("/og.png"),
      slogan: SITE_TAGLINE,
      description:
        "Yaa Creations is a custom software development company building AI-driven software, mobile apps, web applications and its own products for clients in seven countries.",
      foundingDate: "2019",
      founder: { "@type": "Person", name: "Eswaran Arumugam", jobTitle: "Founder", sameAs: [FOUNDER_LI] },
      numberOfEmployees: { "@type": "QuantitativeValue", value: 26 },
      email: EMAIL,
      telephone: PHONE,
      address: {
        "@type": "PostalAddress",
        streetAddress: "3rd Floor, Kendy Plaza, TVS Street, V.Nagar",
        addressLocality: "Rasipuram, Namakkal",
        addressRegion: "Tamil Nadu",
        postalCode: "637408",
        addressCountry: "IN",
      },
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer support", telephone: PHONE, email: EMAIL, areaServed: "IN", availableLanguage: ["en", "ta"] },
        { "@type": "ContactPoint", contactType: "sales", telephone: "+18196783604", email: SALES_EMAIL, areaServed: "CA" },
        { "@type": "ContactPoint", contactType: "sales", telephone: "+6593801745", email: SALES_EMAIL, areaServed: "SG" },
      ],
      sameAs: [FB, LI, IG],
      subjectOf: [
        { "@type": "CreativeWork", url: TOI_URL, publisher: { "@type": "Organization", name: "The Times of India" } },
        { "@type": "CreativeWork", url: ET_URL, publisher: { "@type": "Organization", name: "The Economic Times" } },
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: abs("/"),
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** Page description + breadcrumb trail for an inner page. */
export function pageJsonLd({
  type = "WebPage", path, name, description, crumb, extra = [],
}: { type?: string; path: string; name: string; description: string; crumb?: string; extra?: object[] }) {
  const graph: object[] = [
    {
      "@type": type,
      "@id": abs(path) + "#webpage",
      url: abs(path),
      name,
      description,
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
    },
  ];
  if (crumb) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
        { "@type": "ListItem", position: 2, name: crumb, item: abs(path) },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": [...graph, ...extra] };
}

export { abs as absoluteUrl };
