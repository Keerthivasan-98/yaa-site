"""One-time generator: writes plain static HTML pages for the Yaa Creations site."""
import os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def ic(path, sw=2):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{path}</svg>'

I = {
    "code": ic('<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>'),
    "mobile": ic('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>'),
    "web": ic('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    "design": ic('<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>'),
    "support": ic('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
    "team": ic('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'),
    "ai": ic('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'),
    "arrow": ic('<path d="M5 12h14M12 5l7 7-7 7"/>'),
    "chev": ic('<path d="m6 9 6 6 6-6"/>'),
    "up": ic('<path d="m18 15-6-6-6 6"/>'),
    "phone": ic('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>'),
    "mail": ic('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    "pin": ic('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
    "globe": ic('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
    "heart": ic('<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'),
    "bank": ic('<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>'),
    "cart": ic('<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>'),
    "book": ic('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
    "truck": ic('<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>'),
    "hotel": ic('<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8M2 16h20M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"/>'),
    "home": ic('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'),
    "target": ic('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
    "eye": ic('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'),
    "shield": ic('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
    "zap": ic('<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'),
    "trend": ic('<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>'),
    "check": ic('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>'),
    "fb": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4C10 1 9 3.9 9 6v2H6v4h3v11h5V12h3.5l.5-4z"/></svg>',
    "li": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/></svg>',
    "ig": ic('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
}

SERVICES = [
    ("custom-software", "Custom Software Development", "code", "Bespoke applications built around your exact business processes."),
    ("mobile-apps", "Mobile App Development", "mobile", "High-performance iOS, Android and cross-platform apps."),
    ("web-apps", "Web Application Development", "web", "Responsive, secure and scalable web platforms."),
    ("ui-ux", "UI/UX Design", "design", "Intuitive interfaces your users will love to use."),
    ("maintenance", "Maintenance & Support", "support", "Updates, security patches and 24/7 monitoring."),
    ("staff-augmentation", "Staff Augmentation", "team", "Skilled engineers who plug straight into your team."),
    ("ai-ml", "AI / ML Development", "ai", "Automation and intelligent insights powered by AI."),
]

FB = "https://www.facebook.com/YaaCreations.2017"
LI = "https://www.linkedin.com/company/yaa-creations/about/"
IG = "https://www.instagram.com/yaacreations.2019/"

def socials():
    return (f'<div class="socials"><a href="{FB}" target="_blank" rel="noopener" aria-label="Facebook">{I["fb"]}</a>'
            f'<a href="{LI}" target="_blank" rel="noopener" aria-label="LinkedIn">{I["li"]}</a>'
            f'<a href="{IG}" target="_blank" rel="noopener" aria-label="Instagram">{I["ig"]}</a></div>')

LOGO = '<img src="assets/img/logo.png" alt="Yaa Creations — We Make IT Happen" width="400" height="125">'

# Animated dark backdrop shared by the hero, inner page heroes, stats and CTA
HERO_BG = '<div class="hero-bg" aria-hidden="true"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><div class="grid-lines"></div></div>'

def marquee(inner, n=2, cls=""):
    """Seamless looping strip: the content is repeated n times and the track slides by one copy."""
    groups = f'<div class="marquee-group">{inner}</div>' + f'<div class="marquee-group" aria-hidden="true">{inner}</div>' * (n - 1)
    return f'<div class="marquee{" " + cls if cls else ""}" style="--n:{n}"><div class="marquee-track">{groups}</div></div>'

ANNOUNCE = "".join(f"<span><i>✦</i>{t}</span>" for t in [
    "Featured in <b>The Times of India</b>",
    "Featured in <b>The Economic Times</b>",
    "<b>26</b>-member team in Namakkal, Tamil Nadu",
    "Clients in <b>7 countries</b>",
    "<b>4</b> in-house products: YaaConnect · DocMötez · TurfyLock · Arudam AI",
])

def header(active):
    def a(key, href, label):
        cls = ' class="active"' if key == active else ""
        return f'<a href="{href}"{cls}>{label}</a>'
    dd_items = "".join(
        f'<a href="services.html#{sid}"><span class="ic">{I[icon]}</span><span><strong>{name}</strong><small>{desc}</small></span></a>'
        for sid, name, icon, desc in SERVICES)
    dd_active = " active" if active == "services" else ""
    return f'''<a class="skip-link" href="#main">Skip to content</a>
<div class="announce" aria-label="Announcements">{marquee(ANNOUNCE, 4)}</div>
<header class="header">
  <div class="container">
    <a href="index.html" class="logo" aria-label="Yaa Creations home">{LOGO}</a>
    <nav class="nav" aria-label="Main">
      {a("home", "index.html", "Home")}
      {a("about", "about.html", "About Us")}
      <div class="dd{dd_active}">
        <button type="button" aria-expanded="false" aria-haspopup="true">Services {I["chev"]}</button>
        <div class="dd-menu">{dd_items}</div>
      </div>
      {a("products", "products.html", "Products")}
      {a("gallery", "gallery.html", "Gallery")}
      {a("blog", "blog.html", "Blog")}
      {a("contact", "contact.html", "Contact")}
      <a href="contact.html" class="btn btn-accent mobile-cta">Get a Free Quote {I["arrow"]}</a>
    </nav>
    <a href="contact.html" class="btn btn-dark header-cta">Get a Quote</a>
    <button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>
'''

def footer():
    svc_links = "".join(f'<li><a href="services.html#{sid}">{name}</a></li>' for sid, name, _, _ in SERVICES[:6])
    return f'''<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="logo logo-chip" aria-label="Yaa Creations home">{LOGO}</a>
        <p>Yaa Creations is a custom software development company helping businesses in healthcare, finance, retail and beyond grow with smart, secure and scalable digital solutions — since 2019.</p>
        {socials()}
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="products.html">Products</a></li>
          <li><a href="about.html#founder">Our Founder</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h4>Services</h4>
        <ul>{svc_links}</ul>
      </div>
      <div>
        <h4>Products</h4>
        <ul>
          <li><a href="https://yaaconnect.com/" target="_blank" rel="noopener">YaaConnect</a></li>
          <li><a href="https://www.docmotez.com/" target="_blank" rel="noopener">DocMötez</a></li>
          <li><a href="https://turfylock.com/" target="_blank" rel="noopener">TurfyLock</a></li>
          <li><a href="products.html#arudam">Arudam AI</a></li>
        </ul>
        <h4 style="margin-top:28px">In the News</h4>
        <ul>
          <li><a href="{TOI_URL}" target="_blank" rel="noopener">The Times of India</a></li>
          <li><a href="{ET_URL}" target="_blank" rel="noopener">The Economic Times</a></li>
        </ul>
      </div>
      <div>
        <h4>Get in Touch</h4>
        <ul class="footer-contact">
          <li>{I["phone"]}<a href="tel:+919080185828">+91 90801 85828</a></li>
          <li>{I["mail"]}<a href="mailto:info@yaacreations.com">info@yaacreations.com</a></li>
          <li>{I["mail"]}<a href="mailto:hr@yaacreations.com">hr@yaacreations.com</a></li>
          <li>{I["pin"]}<span>3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408</span></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container">
      <span>© <span data-year>2026</span> Yaa Creations — Custom Software Development Company. All rights reserved.</span>
      <nav aria-label="Legal"><a href="https://yaacreations.com/privacy-policy-2/">Privacy Policy</a><a href="https://yaacreations.com/terms-and-conditions/">Terms &amp; Conditions</a></nav>
    </div>
  </div>
  <div class="footer-tagline" aria-hidden="true">We Make IT Happen</div>
</footer>
<button class="to-top" type="button" aria-label="Back to top">{I["up"]}</button>
<script src="assets/js/main.js"></script>
'''

def page(name, title, desc, active, body):
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#2e7dc5">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<script>document.documentElement.className += " js";</script>
</head>
<body>
{header(active)}
<main id="main">
{body}
</main>
{footer()}
</body>
</html>
'''
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(html)

def page_hero(title, crumb, lead):
    return f'''<section class="page-hero">
  {HERO_BG}
  <div class="container">
    <div class="crumbs"><a href="index.html">Home</a><i>/</i><span>{crumb}</span></div>
    <h1><span class="line"><span>{title}</span></span></h1>
    <p>{lead}</p>
  </div>
</section>'''

def cta(title="Let's build something great together", text="Tell us about your idea — we'll get back within one business day with a clear plan and estimate."):
    return f'''<section class="section-sm">
  <div class="container">
    <div class="cta reveal reveal-zoom">
      {HERO_BG}
      <div><h2>{title}</h2><p>{text}</p></div>
      <div class="actions">
        <a href="contact.html" class="btn btn-accent" data-magnetic>Start With a Brief {I["arrow"]}</a>
        <a href="tel:+919080185828" class="btn btn-glass" data-magnetic>{I["phone"]} Call Us</a>
      </div>
    </div>
  </div>
</section>'''

# ============================ HOME ============================
TECH = [
    ("t-fw", "Frameworks", ["React", "Angular", ".NET", "Node.js"]),
    ("t-cloud", "Cloud", ["AWS", "Azure", "Google Cloud"]),
    ("t-mob", "Mobile", ["React Native", "Flutter"]),
    ("t-db", "Databases", ["MySQL", "MongoDB", "PostgreSQL"]),
    ("t-lang", "Languages", ["Java", "Python", "PHP", "JavaScript", "C#"]),
]
def tech_section():
    def chips(groups):
        return "".join(f'<div class="chip"><i>{"NET" if t[0] == "." else t[:2].upper()}</i>{t}</div>' for _, _, items in groups for t in items)
    return f'''<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Technology Stack</span>
      <h2>Modern tools for <span class="hl">future-ready</span> software</h2>
      <p>A robust, versatile stack that lets us deliver scalable and secure solutions on any platform.</p>
    </div>
    <div class="tech-rows reveal">
      {marquee(chips(TECH[:3]), 3)}
      {marquee(chips(TECH[3:]), 3, "rev")}
    </div>
  </div>
</section>'''

home_services = "".join(f'''<a href="services.html#{sid}" class="card reveal{" warm" if i % 2 else ""}">
  <div class="ic">{I[icon]}</div>
  <h3>{name}</h3>
  <p>{desc}</p>
  <span class="more">Learn more {I["arrow"]}</span>
</a>''' for i, (sid, name, icon, desc) in enumerate(SERVICES[:6]))

WHY = [
    ("Built for real problems", "Custom solutions designed around your actual business challenges."),
    ("Skilled, hands-on team", "Engineers experienced in web, mobile and AI development."),
    ("Fast & transparent", "Quick delivery, flexibility and clear communication at every stage."),
    ("End-to-end partnership", "From planning and design to deployment and ongoing support."),
    ("Secure & high-performing", "Software engineered for reliability and long-term growth."),
    ("Tailored to you", "Solutions shaped to match your workflows and goals."),
]
why_html = "".join(f'''<div class="feature reveal"><div class="num">0{i+1}</div><div><h3>{t}</h3><p>{d}</p></div></div>''' for i, (t, d) in enumerate(WHY))

exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'v2_content.py'), encoding='utf-8').read())
page("index.html", "Yaa Creations — AI-Driven Custom Software Development Company",
     "Yaa Creations builds AI-driven custom software, mobile apps and web applications for healthcare, finance, retail and more. Since 2019.",
     "home", home)

# ============================ ABOUT ============================
INDUSTRIES = [
    ("heart", "Healthcare", ["Telemedicine", "Patient Management"]),
    ("bank", "Finance", ["Mobile Banking", "Investment Platforms"]),
    ("cart", "Retail", ["E-commerce", "Customer Engagement"]),
    ("book", "Education", ["E-learning", "Student Management"]),
    ("truck", "Logistics", ["Tracking", "Fleet Management"]),
    ("hotel", "Hospitality", ["Booking", "Customer Service"]),
    ("home", "Real Estate", ["Property Listings", "Virtual Tours"]),
    ("ai", "Your Industry", ["Let's talk"]),
]
ind_html = "".join(f'''<div class="card industry reveal{" warm" if i % 2 else ""}"><div class="ic">{I[icon]}</div><h3>{n}</h3><div class="tags">{"".join(f"<span>{t}</span>" for t in tags)}</div></div>''' for i, (icon, n, tags) in enumerate(INDUSTRIES))

APPROACH = [("target", "Deep industry understanding", "We learn your domain before we write a line of code."),
            ("zap", "Innovative problem-solving", "Creative, practical answers to complex challenges."),
            ("trend", "Business-aligned technology", "Every technical choice maps to a business objective."),
            ("ai", "Continuous evolution", "We keep pace with new tech so your product stays ahead.")]
appr_html = "".join(f'<div class="card reveal{" warm" if i % 2 else ""}"><div class="ic">{I[ic_]}</div><h3>{t}</h3><p>{d}</p></div>' for i, (ic_, t, d) in enumerate(APPROACH))

WHY_ABOUT = [("Proven track record", "Years of successful project deliveries."),
             ("Industry specialisation", "Deep domain knowledge across key sectors."),
             ("Innovation-driven", "Cutting-edge technology solutions."),
             ("Client-centric approach", "Collaborative and transparent engagement.")]
whya_html = "".join(f'<div class="feature reveal"><div class="num">0{i+1}</div><div><h3>{t}</h3><p>{d}</p></div></div>' for i, (t, d) in enumerate(WHY_ABOUT))

about = f'''{page_hero("About <span class='hl'>Yaa Creations</span>", "About Us", "Started in 2019 with two laptops. Today a 26-member team in Namakkal builds software for clients in seven countries.")}

<section class="section">
  <div class="container split">
    <div class="reveal reveal-left">
      <span class="eyebrow">Our Story</span>
      <h2>Your <span class="hl">strategic technology</span> partner</h2>
      <p>Founded in 2019, Yaa Creations brings specialised experience in custom software development. We work closely with businesses to understand what slows them down — then design and build software that removes the friction.</p>
      <p>With a global mindset and a strong understanding of local market dynamics, our 26-member team serves clients in seven countries from our development centre in Rasipuram, Tamil Nadu.</p>
      <ul class="checklist">
        <li>Experienced software engineers &amp; creative UX/UI designers</li>
        <li>Cloud, infrastructure &amp; quality assurance specialists</li>
        <li>Project managers &amp; strategic business analysts</li>
      </ul>
    </div>
    <div class="visual-panel photo reveal reveal-right" style="background-image:linear-gradient(180deg,rgba(15,42,71,.25) 0%,rgba(15,42,71,.92) 75%),url('assets/img/city.jpg')">
      <div class="vp-year"><b>100+</b><small>Projects delivered</small></div>
      <h3>Commitment to excellence</h3>
      <p>We engineer digital experiences that drive business growth and lasting competitive advantage.</p>
      <div class="vp-badges"><span>Since 2019</span><span>7 Countries</span><span>95% Satisfaction</span></div>
    </div>
  </div>
</section>

{founder_section("bg-warm")}

<section class="section">
  <div class="container grid g-2">
    <div class="vm blue reveal reveal-left"><div class="ic">{I["eye"]}</div><h3>Our Vision</h3><p>To be the premier technology partner that transforms businesses through intelligent, innovative and strategic digital solutions.</p></div>
    <div class="vm orange reveal reveal-right"><div class="ic">{I["target"]}</div><h3>Our Mission</h3><p>To deliver exceptional software development services that turn business challenges into efficient, scalable digital solutions.</p></div>
  </div>
</section>

<section class="section bg-soft">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Industries</span>
      <h2>Industries we <span class="hl">serve</span></h2>
      <p>Domain expertise that helps us move faster and build the right thing.</p>
    </div>
    <div class="grid g-4">{ind_html}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Our Approach</span>
      <h2>A distinctive way of <span class="hl-o">working</span></h2>
    </div>
    <div class="grid g-4">{appr_html}</div>
  </div>
</section>

<section class="section bg-soft">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">How It Works</span>
      <h2>From idea to launch in <span class="hl">four steps</span></h2>
    </div>
    <div class="grid g-4 steps">
      <div class="step reveal"><h3>Discover</h3><p>We understand your goals, users and constraints.</p></div>
      <div class="step reveal"><h3>Design</h3><p>We map flows and craft intuitive UI/UX prototypes.</p></div>
      <div class="step reveal"><h3>Develop</h3><p>Agile sprints with regular demos and clear updates.</p></div>
      <div class="step reveal"><h3>Deliver &amp; Support</h3><p>Smooth launch, then ongoing care and improvement.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Why Choose Us</span>
      <h2>Why choose <span class="hl">Yaa Creations</span></h2>
    </div>
    <div class="grid g-2">{whya_html}</div>
  </div>
</section>

{press_section()}

{cta()}
'''
page("about.html", "About Us — Yaa Creations", "Learn about Yaa Creations: a custom software development company founded in 2019 serving healthcare, finance, retail and more.", "about", about)

# ============================ SERVICES ============================
SVC_DETAIL = {
    "custom-software": ("Tailored software is the backbone of modern business innovation. We build bespoke applications that align perfectly with your processes and give you a real competitive edge.",
                        ["Custom CRM & ERP systems", "API development & integration", "Workflow automation", "Full-stack development"]),
    "mobile-apps": ("Engaging, high-performance mobile apps for iOS, Android and cross-platform — with smooth user experiences that keep customers coming back.",
                    ["iOS & Android native", "React Native & Flutter", "App store deployment", "Offline-first & push notifications"]),
    "web-apps": ("Responsive, secure and scalable web applications that work beautifully on every device and grow with your business.",
                 ["Progressive web apps", "SaaS platforms", "Customer portals & dashboards", "Cloud-native architecture"]),
    "ui-ux": ("User experience is at the heart of everything we create. We design intuitive, visually striking interfaces that make complex tasks feel simple.",
              ["User research & personas", "Wireframes & prototypes", "Design systems", "Usability testing"]),
    "maintenance": ("Keep your software fast, secure and up to date. We provide regular updates, security patches, performance tuning and rapid issue resolution.",
                    ["24/7 monitoring", "Security patches & updates", "Performance optimisation", "Rapid bug fixing"]),
    "staff-augmentation": ("Scale your team on demand with skilled engineers who integrate seamlessly with your existing workflows and culture.",
                           ["Dedicated developers", "Flexible engagement models", "Quick onboarding", "Full-time or part-time"]),
    "ai-ml": ("Harness the transformative potential of Artificial Intelligence and Machine Learning for smarter decisions, automation and better customer experiences.",
              ["Predictive analytics", "Chatbots & NLP", "Computer vision", "Intelligent process automation"]),
}
svc_html = ""
for i, (sid, name, icon, _) in enumerate(SERVICES):
    text, feats = SVC_DETAIL[sid]
    svc_html += f'''<div class="svc" id="{sid}">
  <div class="svc-art reveal reveal-zoom"><div class="big">{I[icon]}</div></div>
  <div class="reveal">
    <span class="num">SERVICE 0{i+1}</span>
    <h2>{name}</h2>
    <p>{text}</p>
    <ul class="checklist">{"".join(f"<li>{f}</li>" for f in feats)}</ul>
    <a href="contact.html" class="btn btn-primary">Discuss Your Project {I["arrow"]}</a>
  </div>
</div>'''

svc_cards = "".join(f'<a href="#{sid}" class="card reveal{" warm" if i % 2 else ""}"><div class="ic">{I[icon]}</div><h3>{name}</h3><p>{desc}</p></a>' for i, (sid, name, icon, desc) in enumerate(SERVICES))

services = f'''{page_hero("Our <span class='hl'>Services</span>", "Services", "End-to-end software development services — designed, built and supported by one dedicated team.")}

<section class="section">
  <div class="container split">
    <div class="photo-frame reveal reveal-left"><img src="assets/img/tech.jpg" alt="Connected digital technology services" loading="lazy" width="1400" height="933" data-parallax="0.06"></div>
    <div class="reveal reveal-right">
      <span class="eyebrow">What We Do</span>
      <h2>One team for your <span class="hl">entire product</span> journey</h2>
      <p>From strategy and design to development, launch and long-term support, Yaa Creations covers every stage, so you get one accountable partner instead of many vendors.</p>
      <ul class="checklist"><li>Healthcare, finance, retail &amp; banking expertise</li><li>AI &amp; machine learning built in where it adds value</li><li>Transparent communication and fast delivery</li></ul>
    </div>
  </div>
</section>

<section class="section-sm bg-soft">
  <div class="container"><div class="grid g-4">{svc_cards}<a href="contact.html" class="card warm reveal" style="background:var(--orange-50)"><div class="ic">{I["arrow"]}</div><h3>Not sure where to start?</h3><p>Talk to us — we'll recommend the right approach.</p></a></div></div>
</section>

<section class="section-sm">
  <div class="container">{svc_html}</div>
</section>

{cta()}
'''
page("services.html", "Software Development Services — Yaa Creations", "Custom software, mobile apps, web applications, UI/UX design, maintenance, staff augmentation and AI/ML development by Yaa Creations.", "services", services)

# ============================ GALLERY ============================
U = "assets/img/gallery/"
GALLERY = [
    ("g1.jpg", "Yaa Creations Anniversary Celebration", "yaa"),
    ("g2.jpg", "Yaa Creations Team", "team"),
    ("g3.jpg", "Pongal Celebration 2026", "pongal"),
    ("g4.jpg", "YaaConnect launch by Mr. Sivasankaran, Aircel founder", "status"),
    ("g5.jpg", "Yaa Creations Team Lunch", "team"),
    ("g6.jpg", "New Year Celebration 2026", "newyear"),
    ("g7.jpg", "Group Discussion Regarding the Project", "status"),
    ("g8.jpg", "Pongal Celebration 2026", "pongal"),
    ("g9.jpg", "Men's Day Celebration", "yaa"),
    ("g10.jpg", "Yaa Creations Team Lunch", "team"),
]
FILTERS = [("all", "All"), ("newyear", "New Year"), ("pongal", "Pongal"), ("team", "Team Out"), ("birthday", "Birthdays"), ("status", "Status Update"), ("yaa", "Yaa Creations")]
filters = "".join(f'<button class="tab{" active" if k == "all" else ""}" type="button" data-filter="{k}">{l}</button>' for k, l in FILTERS)
items = "".join(f'<figure class="g-item reveal" data-cat="{c}"><img src="{U}{p}" alt="{a}" loading="lazy"><figcaption>{a}</figcaption></figure>' for p, a, c in GALLERY)
gallery = f'''{page_hero("Life at <span class='hl'>Yaa Creations</span>", "Gallery", "Celebrations, milestones and everyday moments with the people who build our software.")}
<section class="section">
  <div class="container">
    <div class="filters">{filters}</div>
    <div class="gallery">{items}</div>
  </div>
</section>
<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image preview"><button type="button" aria-label="Close">&times;</button><div><img src="" alt=""><p></p></div></div>
{cta("Want to join our team?", "We're always looking for passionate engineers and designers. Send your profile to hr@yaacreations.com.")}
'''
page("gallery.html", "Gallery — Yaa Creations", "Celebrations, team outings and milestones at Yaa Creations.", "gallery", gallery)

# ============================ BLOG ============================
B = "https://yaacreations.com/"
POSTS = [
    ("heart", "Healthcare", "How Custom Software Development Is Transforming Healthcare", "how-custom-software-development-is-transforming-healthcare-in-2025/", "Telemedicine, patient management and data-driven care — how tailored software is reshaping healthcare."),
    ("design", "UI/UX", "Maximizing ROI Through Strategic UX/UI Design", "maximizing-roi-through-strategic-ux-ui-design/", "Why great design isn't just about looks — it's one of the highest-return investments you can make."),
    ("bank", "Finance", "Mobile-First Banking: Trends and Innovations", "the-rise-of-mobile-first-banking-trends-and-innovations/", "The features, security patterns and experiences defining the next generation of banking apps."),
    ("cart", "Retail", "The Future of Retail: Omnichannel Integration Strategies", "the-future-of-retail-omnichannel-integration-strategies/", "Connecting online and offline channels into one seamless customer journey."),
    ("support", "Support", "Essential Considerations for Application Maintenance", "essential-considerations-for-application-maintenance-and-support/", "What to plan for after launch to keep your application secure, fast and reliable."),
    ("team", "Teams", "Scaling Your Team: A Guide to Effective Staff Augmentation", "scaling-your-development-team-a-guide-to-effective-staff-augmentation/", "How to grow engineering capacity quickly without compromising on quality or culture."),
]
posts = "".join(f'''<article class="post reveal">
  <div class="post-thumb">{I[icon]}</div>
  <div class="post-body">
    <div class="post-meta"><span class="cat">{cat}</span><span>Jan 17, 2025</span><span>Kalaiselvan Natarajan</span></div>
    <h3><a href="{B}{slug}">{title}</a></h3>
    <p>{ex}</p>
    <a href="{B}{slug}" class="more">Read article →</a>
  </div>
</article>''' for icon, cat, title, slug, ex in POSTS)
blog = f'''{page_hero("Insights &amp; <span class='hl'>Articles</span>", "Blog", "Ideas, trends and practical guides on software, design and digital transformation.")}
<section class="section"><div class="container"><div class="grid g-3">{posts}</div></div></section>
{cta()}
'''
page("blog.html", "Blog — Yaa Creations", "Articles on custom software development, UX/UI design, mobile banking, retail and staff augmentation.", "blog", blog)

# ============================ CONTACT ============================
OFFICES = [
    ("pin", "Registered Office — India", "No.108 Marutham Paradise Apartment, Urapakkam, Chennai – 603210"),
    ("pin", "Development Center — India", 'Kendy Plaza (3rd Floor), TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408<br><a href="tel:+919080185828">+91 90801 85828</a>'),
    ("globe", "Sales — Canada", '<a href="tel:+18196783604">+1 (819) 678-3604</a> · <a href="mailto:sales@yaacreations.com">sales@yaacreations.com</a>'),
    ("globe", "Sales — Singapore", '<a href="tel:+6593801745">+65 9380 1745</a> · <a href="mailto:sales@yaacreations.com">sales@yaacreations.com</a>'),
    ("mail", "Email Us", '<a href="mailto:info@yaacreations.com">info@yaacreations.com</a> · Careers: <a href="mailto:hr@yaacreations.com">hr@yaacreations.com</a>'),
]
offices = "".join(f'<div class="office reveal"><div class="ic">{I[i_]}</div><div><h3>{t}</h3><p>{d}</p></div></div>' for i_, t, d in OFFICES)
svc_opts = "".join(f"<option>{n}</option>" for _, n, _, _ in SERVICES)
contact = f'''{page_hero("Let's <span class='hl'>talk</span>", "Contact Us", "Have a project in mind? Tell us about it — we usually reply within one business day.")}
<section class="section">
  <div class="container contact-wrap">
    <div>
      <span class="eyebrow">Get in Touch</span>
      <h2>Our offices</h2>
      <p>Reach out to the team closest to you.</p>
      {offices}
    </div>
    <div class="form-card reveal reveal-right">
      <h2 style="font-size:1.7rem">Send us a message</h2>
      <p>Fill in the details and we'll get back to you shortly.</p>
      <form id="contact-form" novalidate>
        <div class="form-row">
          <div class="field"><label for="f-name">Name <em>*</em></label><input id="f-name" name="name" required autocomplete="name" placeholder="Your full name"></div>
          <div class="field"><label for="f-email">Email <em>*</em></label><input id="f-email" name="email" type="email" required autocomplete="email" placeholder="you@company.com"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="+91 ..."></div>
          <div class="field"><label for="f-service">Service</label><select id="f-service" name="service"><option value="">Select a service</option>{svc_opts}<option>Other</option></select></div>
        </div>
        <div class="field"><label for="f-subject">Subject <em>*</em></label><input id="f-subject" name="subject" required placeholder="How can we help?"></div>
        <div class="field"><label for="f-message">Message <em>*</em></label><textarea id="f-message" name="message" required placeholder="Tell us about your project..."></textarea></div>
        <button type="submit" class="btn btn-primary">Send Message {I["arrow"]}</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>
'''
page("contact.html", "Contact Us — Yaa Creations", "Contact Yaa Creations — offices in Chennai and Rasipuram (India), with sales in Canada and Singapore.", "contact", contact)

print("Built 6 pages into", OUT)
