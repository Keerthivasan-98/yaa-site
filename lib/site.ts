import type { IconName } from "@/components/Icon";

/** Public address of the site. Used for canonical URLs, the sitemap and social cards. */
export const SITE_URL = "https://yaacreations.com";
export const SITE_NAME = "Yaa Creations";
export const SITE_TAGLINE = "We Make IT Happen";

export const FB = "https://www.facebook.com/YaaCreations.2017";
export const LI = "https://www.linkedin.com/company/yaa-creations/about/";
export const IG = "https://www.instagram.com/yaacreations.2019/";
/** LinkedIn profile of the founder, Eswaran Arumugam. */
export const FOUNDER_LI = "https://www.linkedin.com/in/eswaranarumugam/";

export const TOI_URL =
  "https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms";
export const ET_URL =
  "https://economictimes.indiatimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms";

export const PHONE = "+919080185828";
export const PHONE_LABEL = "+91 90801 85828";
export const EMAIL = "info@yaacreations.com";
export const HR_EMAIL = "hr@yaacreations.com";
export const SALES_EMAIL = "sales@yaacreations.com";

/** Founder photo, taken from the team section of yaaconnect.com/about-us/. Shown by FounderPhoto in components/sections.tsx. */
export const FOUNDER_PHOTO: string | null = "/assets/img/founder.png";

export type Service = { id: string; name: string; icon: IconName; desc: string };

export const SERVICES: Service[] = [
  { id: "custom-software", name: "Custom Software Development", icon: "code", desc: "Bespoke applications built around your exact business processes." },
  { id: "mobile-apps", name: "Mobile App Development", icon: "mobile", desc: "High-performance iOS, Android and cross-platform apps." },
  { id: "web-apps", name: "Web Application Development", icon: "web", desc: "Responsive, secure and scalable web platforms." },
  { id: "ui-ux", name: "UI/UX Design", icon: "design", desc: "Intuitive interfaces your users will love to use." },
  { id: "maintenance", name: "Maintenance & Support", icon: "support", desc: "Updates, security patches and 24/7 monitoring." },
  { id: "staff-augmentation", name: "Staff Augmentation", icon: "team", desc: "Skilled engineers who plug straight into your team." },
  { id: "ai-ml", name: "AI / ML Development", icon: "ai", desc: "Automation and intelligent insights powered by AI." },
];

export const SERVICE_DETAIL: Record<string, { text: string; features: string[] }> = {
  "custom-software": {
    text: "Tailored software is the backbone of modern business innovation. We build bespoke applications that align perfectly with your processes and give you a real competitive edge.",
    features: ["Custom CRM & ERP systems", "API development & integration", "Workflow automation", "Full-stack development"],
  },
  "mobile-apps": {
    text: "Engaging, high-performance mobile apps for iOS, Android and cross-platform — with smooth user experiences that keep customers coming back.",
    features: ["iOS & Android native", "React Native & Flutter", "App store deployment", "Offline-first & push notifications"],
  },
  "web-apps": {
    text: "Responsive, secure and scalable web applications that work beautifully on every device and grow with your business.",
    features: ["Progressive web apps", "SaaS platforms", "Customer portals & dashboards", "Cloud-native architecture"],
  },
  "ui-ux": {
    text: "User experience is at the heart of everything we create. We design intuitive, visually striking interfaces that make complex tasks feel simple.",
    features: ["User research & personas", "Wireframes & prototypes", "Design systems", "Usability testing"],
  },
  maintenance: {
    text: "Keep your software fast, secure and up to date. We provide regular updates, security patches, performance tuning and rapid issue resolution.",
    features: ["24/7 monitoring", "Security patches & updates", "Performance optimisation", "Rapid bug fixing"],
  },
  "staff-augmentation": {
    text: "Scale your team on demand with skilled engineers who integrate seamlessly with your existing workflows and culture.",
    features: ["Dedicated developers", "Flexible engagement models", "Quick onboarding", "Full-time or part-time"],
  },
  "ai-ml": {
    text: "Harness the transformative potential of Artificial Intelligence and Machine Learning for smarter decisions, automation and better customer experiences.",
    features: ["Predictive analytics", "Chatbots & NLP", "Computer vision", "Intelligent process automation"],
  },
};

export type Product = {
  id: string;
  name: string;
  category: string;
  tint: "blue" | "orange" | "green" | "violet" | "teal" | "coral" | "pink";
  icon: IconName;
  logo: string | null;
  tagline: string;
  desc: string;
  features: string[];
  url: string;
  cta: string;
  /** Leave out when the launch state is not confirmed: the card then shows no status badge. */
  status?: "Live" | "Coming Soon";
};

export const PRODUCTS: Product[] = [
  {
    id: "yaaconnect", name: "YaaConnect", category: "HR Tech", tint: "blue", icon: "hr", logo: "/assets/img/product-yaaconnect.png",
    tagline: "Smart HRMS where AI meets HR",
    desc: "An AI-powered HR management platform for growing teams, SMEs and enterprises, available on web and mobile.",
    features: ["Face-recognition attendance", "Geo-fencing attendance", "Payroll automation", "Automated recruitment", "Performance tracking", "HR Copilot & AI reports"],
    url: "https://yaaconnect.com/", cta: "Book a Demo", status: "Live",
  },
  {
    id: "docmotez", name: "DocMötez", category: "Health Tech", tint: "orange", icon: "clinic", logo: "/assets/img/product-docmotez.png",
    tagline: "Launch your virtual clinic in minutes",
    desc: "A smart clinical management platform connecting doctors, clinics, patients and pharmacies, with doctor and patient apps.",
    features: ["Patient & doctor management", "In-clinic & video appointments", "Teleconsultation", "E-prescriptions & EHR", "Pharmacy management", "Patient billing"],
    url: "https://www.docmotez.com/", cta: "Get Started", status: "Live",
  },
  {
    id: "docdentq", name: "Doc DentQ", category: "Dental Tech", tint: "teal", icon: "tooth", logo: null,
    tagline: "Run your dental clinic smarter, from booking to billing",
    desc: "A cloud-based clinic management platform for dental practices, from the DocMötez family: appointments, patient records, billing and pharmacy in one place.",
    features: ["Easy appointment booking", "Digital dental records & follow-ups", "Tooth-wise dental X-rays", "Billing & WhatsApp invoices", "Custom treatment packages", "Pharmacy management"],
    url: "https://docdentq.docmotez.com/", cta: "Request a Demo", status: "Live",
  },
  {
    id: "turfylock", name: "TurfyLock", category: "Sports Tech", tint: "green", icon: "turf", logo: null,
    tagline: "Find your turf, lock your slot",
    desc: "A booking platform for turfs, arenas and sports clubs: players book in seconds, and venue owners grow their bookings.",
    features: ["Real-time slot availability", "Instant booking", "Secure UPI & card payments", "QR check-in", "Tournament hub", "Partner tools for venue owners"],
    url: "https://turfylock.com/", cta: "Book Your Turf", status: "Live",
  },
  // YaaCRM and AI Summary (AI discharge summaries for hospitals): no website link, feature list or launch state was supplied yet.
  // Add `url`, `features` and `status` here once they are confirmed.
  {
    id: "yaacrm", name: "YaaCRM", category: "CRM", tint: "coral", icon: "crm", logo: null,
    tagline: "Customer relationships, managed in one place",
    desc: "YaaCRM is the customer relationship management platform from Yaa Creations. Get in touch for details or a walkthrough.",
    features: [],
    url: "/contact/", cta: "Enquire Now",
  },
  {
    id: "ai-summary", name: "AI Summary", category: "Healthcare AI", tint: "pink", icon: "summary", logo: null,
    tagline: "AI discharge summaries for hospitals",
    desc: "AI Summary uses AI to prepare patient discharge summaries for hospitals. Get in touch for details or a walkthrough.",
    features: [],
    url: "/contact/", cta: "Enquire Now",
  },
  {
    id: "arudam", name: "Arudam AI", category: "Artificial Intelligence", tint: "violet", icon: "spark", logo: null,
    tagline: "Our next AI product is on its way",
    desc: "Arudam AI is the newest product from the Yaa Creations lab. Get in touch to be the first to know when it launches.",
    features: [],
    url: "/contact/", cta: "Get Notified", status: "Coming Soon",
  },
];

export const NAV = [
  { key: "home", href: "/", label: "Home" },
  { key: "about", href: "/about/", label: "About Us" },
  { key: "products", href: "/products/", label: "Products" },
  { key: "gallery", href: "/gallery/", label: "Gallery" },
  { key: "blog", href: "/blog/", label: "Blog" },
  { key: "contact", href: "/contact/", label: "Contact" },
] as const;
