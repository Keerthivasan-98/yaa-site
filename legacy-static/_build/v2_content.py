# ---- v2 content: products, founder, press, new home + products page ----
# Executed inside build.py's namespace (uses I, SERVICES, page, page_hero, cta, tech_section, OUT).

I.update({
    "turf": ic('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M12 5v14"/><circle cx="12" cy="12" r="3"/><path d="M2 9h3v6H2M22 9h-3v6h3"/>'),
    "spark": ic('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>'),
    "news": ic('<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>'),
    "ext": ic('<path d="M7 17 17 7M7 7h10v10"/>'),
    "hr": ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>'),
    "clinic": ic('<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>'),
})

TOI_URL = "https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms"
ET_URL = "https://economictimes.indiatimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms"

# id, name, category, tint, icon, logo(or None), tagline, description, features, url, cta, status
PRODUCTS = [
    ("yaaconnect", "YaaConnect", "HR Tech", "blue", "hr", "assets/img/product-yaaconnect.png",
     "Smart HRMS where AI meets HR",
     "An AI-powered HR management platform for growing teams, SMEs and enterprises, available on web and mobile.",
     ["Face-recognition attendance", "Geo-fencing attendance", "Payroll automation", "Automated recruitment", "Performance tracking", "HR Copilot & AI reports"],
     "https://yaaconnect.com/", "Book a Demo", "Live"),
    ("docmotez", "DocMötez", "Health Tech", "orange", "clinic", "assets/img/product-docmotez.png",
     "Launch your virtual clinic in minutes",
     "A smart clinical management platform connecting doctors, clinics, patients and pharmacies, with doctor and patient apps.",
     ["Patient & doctor management", "In-clinic & video appointments", "Teleconsultation", "E-prescriptions & EHR", "Pharmacy management", "Patient billing"],
     "https://www.docmotez.com/", "Get Started", "Live"),
    ("turfylock", "TurfyLock", "Sports Tech", "green", "turf", None,
     "Find your turf, lock your slot",
     "A booking platform for turfs, arenas and sports clubs: players book in seconds, and venue owners grow their bookings.",
     ["Real-time slot availability", "Instant booking", "Secure UPI & card payments", "QR check-in", "Tournament hub", "Partner tools for venue owners"],
     "https://turfylock.com/", "Book Your Turf", "Live"),
    ("arudam", "Arudam AI", "Artificial Intelligence", "violet", "spark", None,
     "Our next AI product is on its way",
     "Arudam AI is the newest product from the Yaa Creations lab. Get in touch to be the first to know when it launches.",
     [],
     "contact.html", "Get Notified", "Coming Soon"),
]

def product_mark(p):
    pid, name, cat, tint, icon, logo = p[:6]
    if logo:
        return f'<img src="{logo}" alt="{name} logo" loading="lazy" width="772" height="324">'
    return f'<span class="wordmark"><span class="wm-ic">{I[icon]}</span>{name}</span>'

def product_card(p, big=False):
    pid, name, cat, tint, icon, logo, tag, desc, feats, url, cta_label, status = p
    ext = url.startswith("http")
    tgt = ' target="_blank" rel="noopener"' if ext else ""
    chips = "".join(f"<li>{f}</li>" for f in (feats if big else feats[:4]))
    status_cls = "soon" if status != "Live" else "live"
    return f'''<article class="showcase tint-{tint} reveal" id="{pid}" data-tilt>
  <div class="sc-head"><span class="pill">{I[icon]} {cat}</span><span class="status {status_cls}">{status}</span></div>
  <div class="sc-mark">{product_mark(p)}</div>
  <h3>{tag}</h3>
  <p>{desc}</p>
  {f'<ul class="chips">{chips}</ul>' if chips else ''}
  <div class="sc-foot">
    <a href="{url}"{tgt} class="btn btn-dark">{cta_label} {I["ext"] if ext else I["arrow"]}</a>
    {f'<span class="sc-url">{url.split("//")[1].strip("/").replace("www.", "")}</span>' if ext else ''}
  </div>
</article>'''

def founder_photo():
    if os.path.exists(os.path.join(OUT, "assets/img/founder.jpg")):
        return '<img src="assets/img/founder.jpg" alt="Eswaran Arumugam, Founder of Yaa Creations" loading="lazy">'
    return '<div class="monogram" role="img" aria-label="Eswaran Arumugam">EA</div>'

def founder_section(bg=""):
    return f'''<section class="section {bg}" id="founder">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Our Founder</span>
      <h2>From a farming village to clients in <span class="hl">seven countries</span></h2>
    </div>
    <div class="letter reveal reveal-zoom">
      <div class="letter-text">
        <p class="letter-hello">The story behind Yaa Creations</p>
        <p><strong>Eswaran Arumugam</strong> is a farmer's son from a small village in Tamil Nadu. He grew up watching his village's fortunes rise and fall with farming.</p>
        <p>After a nine-year IT career in Chennai, he came home to build something of his own. He started <strong>Yaa Creations</strong> with just <strong>two laptops</strong> and a belief that world-class software can be built from a small town.</p>
        <p>Today the Namakkal-based company has a <strong>26-member team</strong>, clients in <strong>seven countries</strong>, <strong>₹1.5 crore</strong> in annual project revenue, and four in-house products.</p>
        <div class="sign">
          <b>Eswaran Arumugam</b>
          <span>Founder, Yaa Creations</span>
        </div>
      </div>
      <div class="letter-art" aria-hidden="false">
        <div class="stamp" aria-hidden="true"><span>YAA CREATIONS</span><b>{I["spark"]}</b><span>RASIPURAM · 2019</span></div>
        <div class="lines" aria-hidden="true"><i></i><i></i><i></i></div>
        <figure class="polaroid">{founder_photo()}<figcaption>Eswaran Arumugam</figcaption></figure>
        <div class="press-mini">
          <a href="{TOI_URL}" target="_blank" rel="noopener"><span class="pub serif">The Times of India</span>{I["ext"]}</a>
          <a href="{ET_URL}" target="_blank" rel="noopener"><span class="pub serif">The Economic Times</span>{I["ext"]}</a>
        </div>
      </div>
    </div>
  </div>
</section>'''

def press_section(bg="bg-warm"):
    return f'''<section class="section {bg}" id="press">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">In the News</span>
      <h2>Our story, <span class="hl-o">in the headlines</span></h2>
      <p>National media have covered how Yaa Creations grew from two laptops into a global software company.</p>
    </div>
    <div class="grid g-2">
      <a class="press-card reveal" href="{TOI_URL}" target="_blank" rel="noopener">
        <span class="pub serif">The Times of India</span>
        <h3>A farmer's son built a Namakkal software company with 26 employees and clients in seven countries.</h3>
        <span class="more">Read on Times of India {I["ext"]}</span>
      </a>
      <a class="press-card reveal" href="{ET_URL}" target="_blank" rel="noopener">
        <span class="pub serif">The Economic Times</span>
        <h3>After a nine-year Chennai IT career, he started with two laptops and built a ₹1.5 crore software business.</h3>
        <span class="more">Read on Economic Times {I["ext"]}</span>
      </a>
    </div>
  </div>
</section>'''

STEPS = [("Discover", "We learn your goals, users and constraints, then agree on a clear scope."),
         ("Design", "We map the flows and build clickable UI/UX prototypes before any code."),
         ("Develop", "We build in agile sprints, with demos and updates every week."),
         ("Deliver & Support", "A smooth launch, followed by ongoing care, monitoring and improvement.")]
steps_html = "".join(f'''<div class="step-card reveal reveal-right"><div class="sn"><small>STEP</small><b>0{i+1}</b></div><div><h3>{t}</h3><p>{d}</p></div></div>''' for i, (t, d) in enumerate(STEPS))

# Hero orbit: the four products circle the Yaa Creations core, service icons ride the outer ring
orbit_products = "".join(
    f'''<div class="node" style="--a:{i * 90 - 45}deg"><a href="products.html#{p[0]}" class="pnode pn-{p[3]}"><span class="pi">{I[p[4]]}</span><b>{p[1]}</b></a></div>'''
    for i, p in enumerate(PRODUCTS))
orbit_services = "".join(
    f'''<div class="node" style="--a:{i * 60}deg"><span class="snode">{I[icon]}</span></div>'''
    for i, (_, _, icon, _) in enumerate(SERVICES[:6]))

BAND = "".join(f"<span>{t}</span><i>✦</i>" for t in ["Custom Software", "Mobile Apps", "Web Platforms", "UI/UX Design", "AI &amp; ML", "Staff Augmentation"])

home_services2 = "".join(f'''<a href="services.html#{sid}" class="card reveal{" warm" if i % 2 else ""}">
  <span class="card-num">0{i+1}</span>
  <div class="ic">{I[icon]}</div>
  <h3>{name}</h3>
  <p>{desc}</p>
  <span class="more">Learn more {I["arrow"]}</span>
</a>''' for i, (sid, name, icon, desc) in enumerate(SERVICES[:6]))

home = f'''<section class="hero">
  {HERO_BG}
  <div class="container hero-grid">
    <div class="hero-copy">
      <a href="#press" class="news-chip">{I["news"]}<span>Featured in <b>The Times of India</b> &amp; <b>The Economic Times</b></span>{I["arrow"]}</a>
      <h1 class="hero-title">
        <span class="line" style="--i:0"><span>Smart software,</span></span>
        <span class="line" style="--i:1"><span><em>built to grow</em></span></span>
        <span class="line" style="--i:2"><span>your <span class="rotator" data-words="business,clinic,team,store,venue"><span class="w">business</span></span>.</span></span>
      </h1>
      <p class="lead">Yaa Creations builds AI-driven custom software and our own products. Our 26-member team works from Namakkal, Tamil Nadu, for clients in seven countries.</p>
      <div class="hero-actions">
        <a href="contact.html" class="btn btn-accent" data-magnetic>Start a Project {I["arrow"]}</a>
        <a href="products.html" class="btn btn-glass" data-magnetic>Explore Our Products</a>
      </div>
      <p class="hero-note"><i class="pulse"></i>Building software from Namakkal since 2019</p>
    </div>
    <div class="orbit-wrap">
      <div class="orbit">
        <div class="ring r3"></div><div class="ring r2"></div><div class="ring r1"></div>
        <div class="track rev" aria-hidden="true">{orbit_services}</div>
        <div class="track">{orbit_products}</div>
        <div class="core"><img src="assets/img/logo.png" alt="Yaa Creations" width="400" height="125"></div>
        <div class="fcard f1"><span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div><b>100+</b><small>Projects delivered</small></div></div>
        <div class="fcard f2"><span class="fi">{I["globe"]}</span><div><b>7 countries</b><small>Clients worldwide</small></div></div>
      </div>
    </div>
  </div>
  <a href="#products" class="scroll-cue" aria-label="Scroll to our products"><span></span></a>
</section>

<section class="press-strip">
  <div class="container">
    <p class="ps-label">As featured in</p>
    <div class="ps-logos">
      <a href="{TOI_URL}" target="_blank" rel="noopener" class="pub serif">The Times of India</a>
      <a href="{ET_URL}" target="_blank" rel="noopener" class="pub serif">The Economic Times</a>
    </div>
    <div class="ps-stats"><span><b data-count="26">26</b> team members</span><span><b data-count="7">7</b> countries</span><span><b data-count="100" data-suffix="+">100+</b> projects</span><span><b data-count="4">4</b> products</span></div>
  </div>
</section>

<section class="section" id="products">
  <div class="container">
    <div class="head-row reveal">
      <div><span class="eyebrow">Our Products</span><h2>Products built <span class="hl">in-house.</span></h2><p>Platforms we designed, built and run ourselves, ready for your business today.</p></div>
      <a href="products.html" class="link-arrow">Explore all products {I["ext"]}</a>
    </div>
    <div class="grid g-2">{"".join(product_card(p) for p in PRODUCTS)}</div>
  </div>
</section>

<div class="band" aria-hidden="true">{marquee(BAND, 3)}</div>

<section class="section bg-soft">
  <div class="container">
    <div class="head-row reveal">
      <div><span class="eyebrow">Services</span><h2>What we build <span class="hl">for you.</span></h2><p>End-to-end software services, from the first idea to long-term support.</p></div>
      <a href="services.html" class="link-arrow">View all services {I["ext"]}</a>
    </div>
    <div class="grid g-3">{home_services2}</div>
  </div>
</section>

{founder_section()}

<section class="section bg-warm">
  <div class="container split split-top">
    <div class="reveal reveal-left sticky-col">
      <span class="eyebrow">How We Work</span>
      <h2>The most practical way <span class="hl">to build software.</span></h2>
      <p>Every project follows the same proven four-step process, so you always know what's next, what it costs and when it ships.</p>
      <a href="contact.html" class="btn btn-dark">Start With a Brief {I["arrow"]}</a>
    </div>
    <div class="timeline"><i class="tl-fill" aria-hidden="true"></i>{steps_html}</div>
  </div>
</section>

<section class="section stats">
  {HERO_BG}
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Achievements</span>
      <h2>Numbers that <span class="hl">speak for us</span></h2>
    </div>
    <div class="grid g-4">
      <div class="stat reveal"><b data-count="100" data-suffix="+">100+</b><span>Projects delivered</span></div>
      <div class="stat reveal"><b data-count="26" data-suffix="">26</b><span>Team members</span></div>
      <div class="stat reveal"><b data-count="7" data-suffix="">7</b><span>Countries with clients</span></div>
      <div class="stat reveal"><b data-count="95" data-suffix="%">95%</b><span>Client satisfaction</span></div>
    </div>
  </div>
</section>

{tech_section()}

{press_section()}

{cta("What's the one digital solution your business needs right now?", "Every business is different, and your software should be too. Share your challenge and we'll shape a solution around it.")}
'''

products_page = f'''{page_hero("Our <span class='hl'>Products</span>", "Products", "Four platforms built in-house by Yaa Creations, for HR, healthcare, sports and AI.")}
<section class="section">
  <div class="container"><div class="grid g-2">{"".join(product_card(p, big=True) for p in PRODUCTS)}</div></div>
</section>
<section class="section bg-warm">
  <div class="container split">
    <div class="reveal reveal-left">
      <span class="eyebrow">Need Something Custom?</span>
      <h2>Love a product but need it <span class="hl">your way?</span></h2>
      <p>Every Yaa Creations product can be customised, white-labelled or integrated with your existing systems, by the same team that built it.</p>
      <ul class="checklist"><li>Custom modules &amp; workflows</li><li>Integration with your ERP, CRM or payment gateway</li><li>Dedicated onboarding &amp; support</li></ul>
      <a href="contact.html" class="btn btn-dark">Talk to Our Team {I["arrow"]}</a>
    </div>
    <div class="photo-frame reveal reveal-right"><img src="assets/img/tech.jpg" alt="Connected digital products" loading="lazy" width="1400" height="933" data-parallax="0.06"></div>
  </div>
</section>
{press_section("")}
{cta()}
'''
page("products.html", "Our Products: YaaConnect, DocMötez, TurfyLock & Arudam AI | Yaa Creations",
     "In-house products by Yaa Creations: YaaConnect AI-powered HRMS, DocMötez clinic management, TurfyLock turf booking and Arudam AI.",
     "products", products_page)
