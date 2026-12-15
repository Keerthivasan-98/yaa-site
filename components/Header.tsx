"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import TLink from "./TLink";
import { SERVICES } from "@/lib/site";

const LOGO = <img src="/assets/img/logo.png" alt="Yaa Creations — We Make IT Happen" width={400} height={125} fetchPriority="high" />;

function activeKey(pathname: string) {
  const first = pathname.split("/").filter(Boolean)[0];
  return first || "home";
}

export default function Header() {
  const active = activeKey(usePathname());
  const headerRef = useRef<HTMLElement>(null);
  const ddRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [navTop, setNavTop] = useState<number | null>(null);
  const [ddOpen, setDdOpen] = useState(false); // services dropdown (click for touch / mobile)
  const [ddHold, setDdHold] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!ddOpen) return;
    const onClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node) && window.innerWidth > 960) setDdOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [ddOpen]);

  // Pages no longer reload between links, so menus are closed by hand when a link is followed.
  function closeMenus() {
    setOpen(false);
    setDdOpen(false);
  }
  function followDropdownLink() {
    closeMenus();
    (document.activeElement as HTMLElement | null)?.blur();
    setDdHold(true); // let the hover-opened menu fall away under the cursor
    window.setTimeout(() => setDdHold(false), 500);
  }
  function toggleMenu() {
    if (headerRef.current) setNavTop(Math.max(0, headerRef.current.getBoundingClientRect().bottom));
    setOpen((v) => !v);
  }

  const link = (key: string, href: string, label: string) => (
    <TLink href={href} className={key === active ? "active" : undefined} onClick={closeMenus}>{label}</TLink>
  );

  return (
    <header ref={headerRef} className={"header" + (scrolled ? " scrolled" : "")}>
      <div className="container">
        <TLink href="/" className="logo" aria-label="Yaa Creations home" onClick={closeMenus}>{LOGO}</TLink>
        <nav className={"nav" + (open ? " open" : "")} aria-label="Main" style={navTop === null ? undefined : { top: navTop }}>
          {link("home", "/", "Home")}
          {link("about", "/about/", "About Us")}
          <div ref={ddRef} className={"dd" + (active === "services" ? " active" : "") + (ddOpen ? " open" : "")}>
            <button type="button" aria-expanded={ddOpen} aria-haspopup="true" onClick={() => setDdOpen((v) => !v)}>
              Services <Icon name="chev" />
            </button>
            <div className="dd-menu" style={ddHold ? { pointerEvents: "none" } : undefined}>
              {SERVICES.map((s) => (
                <TLink key={s.id} href={`/services/#${s.id}`} onClick={followDropdownLink}>
                  <span className="ic"><Icon name={s.icon} /></span>
                  <span><strong>{s.name}</strong><small>{s.desc}</small></span>
                </TLink>
              ))}
            </div>
          </div>
          {link("products", "/products/", "Products")}
          {link("gallery", "/gallery/", "Gallery")}
          {link("blog", "/blog/", "Blog")}
          {link("contact", "/contact/", "Contact")}
          <TLink href="/contact/" className="btn btn-accent mobile-cta" onClick={closeMenus}>Get a Free Quote <Icon name="arrow" /></TLink>
        </nav>
        <TLink href="/contact/" className="btn btn-dark header-cta">Get a Quote</TLink>
        <button
          className={"burger" + (open ? " open" : "")}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={toggleMenu}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
