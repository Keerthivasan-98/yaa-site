"use client";

import { useEffect, useRef, useState } from "react";

const U = "/assets/img/gallery/";

const GALLERY = [
  { file: "g1.jpg", alt: "Yaa Creations Anniversary Celebration", cat: "yaa", w: 1400, h: 1050 },
  { file: "g2.jpg", alt: "Yaa Creations Team", cat: "team", w: 1400, h: 1050 },
  { file: "g3.jpg", alt: "Pongal Celebration 2026", cat: "pongal", w: 1400, h: 1050 },
  { file: "g4.jpg", alt: "YaaConnect launch by Mr. Sivasankaran, Aircel founder", cat: "status", w: 1080, h: 1080 },
  { file: "g5.jpg", alt: "Yaa Creations Team Lunch", cat: "team", w: 1400, h: 1050 },
  { file: "g6.jpg", alt: "New Year Celebration 2026", cat: "newyear", w: 1400, h: 670 },
  { file: "g7.jpg", alt: "Group Discussion Regarding the Project", cat: "status", w: 960, h: 960 },
  { file: "g8.jpg", alt: "Pongal Celebration 2026", cat: "pongal", w: 1400, h: 1050 },
  { file: "g9.jpg", alt: "Men's Day Celebration", cat: "yaa", w: 960, h: 960 },
  { file: "g10.jpg", alt: "Yaa Creations Team Lunch", cat: "team", w: 1400, h: 1050 },
];

const FILTERS = [
  ["all", "All"], ["newyear", "New Year"], ["pongal", "Pongal"], ["team", "Team Out"],
  ["birthday", "Birthdays"], ["status", "Status Update"], ["yaa", "Yaa Creations"],
];

export default function Gallery() {
  const grid = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("all");
  const [shown, setShown] = useState<{ src: string; alt: string } | null>(null);
  const [open, setOpen] = useState(false);

  // The scroll-reveal script owns the class list of each photo, so filtering toggles classes directly.
  function applyFilter(f: string) {
    setFilter(f);
    grid.current?.querySelectorAll<HTMLElement>(".g-item").forEach((it) => {
      const hide = f !== "all" && it.getAttribute("data-cat") !== f;
      it.classList.toggle("hide", hide);
      it.classList.remove("pop");
      if (!hide) { void it.offsetWidth; it.classList.add("pop"); }
    });
  }

  function show(src: string, alt: string) {
    setShown({ src, alt });
    setOpen(true);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="filters">
            {FILTERS.map(([k, label]) => (
              <button key={k} className={"tab" + (k === filter ? " active" : "")} type="button" data-filter={k} onClick={() => applyFilter(k)}>{label}</button>
            ))}
          </div>
          <div className="gallery" ref={grid}>
            {GALLERY.map((g) => (
              <figure
                key={g.file}
                className="g-item reveal"
                data-cat={g.cat}
                tabIndex={0}
                onClick={() => show(U + g.file, g.alt)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(U + g.file, g.alt); } }}
              >
                <img src={U + g.file} alt={g.alt} loading="lazy" width={g.w} height={g.h} />
                <figcaption>{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <div
        className={"lightbox" + (open ? " open" : "")}
        role="dialog"
        aria-modal="true"
        aria-label="Image preview"
        onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === "BUTTON") setOpen(false); }}
      >
        <button type="button" aria-label="Close">&times;</button>
        <div>{shown && <img src={shown.src} alt={shown.alt} />}<p>{shown?.alt}</p></div>
      </div>
    </>
  );
}
