import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import Icon, { type IconName } from "@/components/Icon";
import { JsonLd, PageHero } from "@/components/ui";
import { pageJsonLd, pageMeta } from "@/lib/seo";
import { EMAIL, HR_EMAIL, PHONE, PHONE_LABEL, SALES_EMAIL } from "@/lib/site";

const META = {
  title: "Contact Us — Yaa Creations",
  description: "Contact Yaa Creations — offices in Chennai and Rasipuram (India), with sales in Canada and Singapore.",
  path: "/contact/",
};
export const metadata = pageMeta(META);

const sales = <a href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a>;

const OFFICES: [IconName, string, ReactNode][] = [
  ["pin", "Registered Office — India", "No.108 Marutham Paradise Apartment, Urapakkam, Chennai – 603210"],
  ["pin", "Development Center — India", <>Kendy Plaza (3rd Floor), TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408<br /><a href={`tel:${PHONE}`}>{PHONE_LABEL}</a></>],
  ["globe", "Sales — Canada", <><a href="tel:+18196783604">+1 (819) 678-3604</a> · {sales}</>],
  ["globe", "Sales — Singapore", <><a href="tel:+6593801745">+65 9380 1745</a> · {sales}</>],
  ["mail", "Email Us", <><a href={`mailto:${EMAIL}`}>{EMAIL}</a> · Careers: <a href={`mailto:${HR_EMAIL}`}>{HR_EMAIL}</a></>],
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ type: "ContactPage", path: META.path, name: META.title, description: META.description, crumb: "Contact Us" })} />

      <PageHero
        title={<>Let&apos;s <span className="hl">talk</span></>}
        crumb="Contact Us"
        lead="Have a project in mind? Tell us about it — we usually reply within one business day."
      />

      <section className="section">
        <div className="container contact-wrap">
          <div>
            <span className="eyebrow">Get in Touch</span>
            <h2>Our offices</h2>
            <p>Reach out to the team closest to you.</p>
            {OFFICES.map(([icon, title, detail]) => (
              <div className="office reveal" key={title}><div className="ic"><Icon name={icon} /></div><div><h3>{title}</h3><p>{detail}</p></div></div>
            ))}
          </div>
          <div className="form-card reveal reveal-right">
            <h2 style={{ fontSize: "1.7rem" }}>Send us a message</h2>
            <p>Fill in the details and we&apos;ll get back to you shortly.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
