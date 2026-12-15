import Icon from "./Icon";
import TLink from "./TLink";
import Year from "./Year";
import { EMAIL, ET_URL, FB, HR_EMAIL, IG, LI, PHONE, PHONE_LABEL, PRODUCTS, SERVICES, TOI_URL } from "@/lib/site";

export function Socials() {
  return (
    <div className="socials">
      <a href={FB} target="_blank" rel="noopener" aria-label="Facebook"><Icon name="fb" /></a>
      <a href={LI} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="li" /></a>
      <a href={IG} target="_blank" rel="noopener" aria-label="Instagram"><Icon name="ig" /></a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <TLink href="/" className="logo logo-chip" aria-label="Yaa Creations home">
              <img src="/assets/img/logo.png" alt="Yaa Creations — We Make IT Happen" width={400} height={125} />
            </TLink>
            <p>Yaa Creations is a custom software development company helping businesses in healthcare, finance, retail and beyond grow with smart, secure and scalable digital solutions — since 2019.</p>
            <Socials />
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><TLink href="/">Home</TLink></li>
              <li><TLink href="/about/">About Us</TLink></li>
              <li><TLink href="/services/">Services</TLink></li>
              <li><TLink href="/products/">Products</TLink></li>
              <li><TLink href="/about/#founder">Our Founder</TLink></li>
              <li><TLink href="/gallery/">Gallery</TLink></li>
              <li><TLink href="/blog/">Blog</TLink></li>
              <li><TLink href="/contact/">Contact Us</TLink></li>
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}><TLink href={`/services/#${s.id}`}>{s.name}</TLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Products</h3>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  {p.url.startsWith("http")
                    ? <a href={p.url} target="_blank" rel="noopener">{p.name}</a>
                    : <TLink href={`/products/#${p.id}`}>{p.name}</TLink>}
                </li>
              ))}
            </ul>
            <h3 style={{ marginTop: 28 }}>In the News</h3>
            <ul>
              <li><a href={TOI_URL} target="_blank" rel="noopener">The Times of India</a></li>
              <li><a href={ET_URL} target="_blank" rel="noopener">The Economic Times</a></li>
            </ul>
          </div>
          <div>
            <h3>Get in Touch</h3>
            <ul className="footer-contact">
              <li><Icon name="phone" /><a href={`tel:${PHONE}`}>{PHONE_LABEL}</a></li>
              <li><Icon name="mail" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><Icon name="mail" /><a href={`mailto:${HR_EMAIL}`}>{HR_EMAIL}</a></li>
              <li><Icon name="pin" /><span>3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© <Year /> Yaa Creations — Custom Software Development Company. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="https://yaacreations.com/privacy-policy-2/">Privacy Policy</a>
            <a href="https://yaacreations.com/terms-and-conditions/">Terms &amp; Conditions</a>
          </nav>
        </div>
      </div>
      <div className="footer-tagline" aria-hidden="true">We Make IT Happen</div>
    </footer>
  );
}
