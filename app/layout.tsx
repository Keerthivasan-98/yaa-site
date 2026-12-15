import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import { JsonLd, Marquee } from "@/components/ui";
import { pageMeta, siteJsonLd } from "@/lib/seo";
import { PRODUCTS, SITE_NAME, SITE_URL } from "@/lib/site";

// Fonts are downloaded at build time and served from the site itself (no request to Google at runtime).
const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: "Yaa Creations — AI-Driven Custom Software Development Company",
    description:
      "Yaa Creations builds AI-driven custom software, mobile apps and web applications for healthcare, finance, retail and more. Since 2019.",
    path: "/",
  }),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Yaa Creations", "custom software development company", "AI software development", "mobile app development",
    "web application development", "UI/UX design", "staff augmentation", "software company in Namakkal",
    "software company in Tamil Nadu", ...PRODUCTS.map((p) => p.name),
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2e7dc5",
};

const ANNOUNCE = [
  <>Featured in <b>The Times of India</b></>,
  <>Featured in <b>The Economic Times</b></>,
  <><b>26</b>-member team in Namakkal, Tamil Nadu</>,
  <>Clients in <b>7 countries</b></>,
  <><b>{PRODUCTS.length}</b> in-house products: {PRODUCTS.map((p) => p.name).join(" · ")}</>,
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Marks the page as scripted before first paint, so scroll reveals start hidden without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.className += " js";' }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="announce" aria-label="Announcements">
          <Marquee n={4}>
            {ANNOUNCE.map((item, i) => <span key={i}><i>✦</i>{item}</span>)}
          </Marquee>
        </div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SiteEffects />
        <JsonLd data={siteJsonLd} />
      </body>
    </html>
  );
}
