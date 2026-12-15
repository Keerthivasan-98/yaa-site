"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { settlePageTransition } from "@/lib/page-transition";

const REVEAL_CLASSES = ["reveal", "in", "reveal-left", "reveal-right", "reveal-zoom"];
const SPOT = ".card,.showcase,.press-card,.feature,.post,.stat,.office,.step-card";

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

/**
 * All page motion in one place: scroll progress, back-to-top, scroll reveals, counters,
 * timeline, parallax, hero glow, card spotlight, tilt and magnetic buttons.
 * It re-runs on every route change so freshly rendered pages are wired up too.
 * Hand-written, no animation libraries, and it honours prefers-reduced-motion.
 */
export default function SiteEffects() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const toTop = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const doc = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const all = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
      Array.from(root.querySelectorAll<T>(sel));

    let alive = true;
    const cleanups: Array<() => void> = [];
    const on = (target: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };
    const later = (fn: () => void, ms: number) => {
      const t = window.setTimeout(fn, ms);
      cleanups.push(() => window.clearTimeout(t));
    };

    /* ---------- Scroll-driven bits: progress bar, back-to-top, timeline, parallax ---------- */
    const timelines = all(".timeline").map((tl) => ({ tl, steps: all(".step-card", tl) }));
    const parallax = reduce ? [] : all("[data-parallax]");
    let ticking = false;

    function update() {
      ticking = false;
      if (!alive) return;
      const y = window.scrollY, vh = window.innerHeight;
      const max = doc.scrollHeight - vh;
      if (bar.current) bar.current.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
      if (toTop.current) toTop.current.classList.toggle("show", y > 600);

      // Measure everything first, then write, so the browser lays the page out only once per frame.
      const mark = vh * 0.62;
      const tlRects = timelines.map((t) => ({ rect: t.tl.getBoundingClientRect(), steps: t.steps.map((s) => s.getBoundingClientRect()) }));
      const pxRects = parallax.map((el) => el.getBoundingClientRect());

      // Process timeline: the line fills and steps light up as you scroll past them
      timelines.forEach((t, i) => {
        const r = tlRects[i].rect;
        t.tl.style.setProperty("--p", clamp((mark - r.top) / r.height, 0, 1).toFixed(3));
        t.steps.forEach((s, j) => {
          const sr = tlRects[i].steps[j];
          s.classList.toggle("active", sr.top + sr.height / 2 <= mark + 1);
        });
      });

      parallax.forEach((el, i) => {
        const r = pxRects[i];
        if (r.bottom < -120 || r.top > vh + 120) return;
        const speed = parseFloat(el.getAttribute("data-parallax") || "") || 0.08;
        el.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1) + "px,0)";
      });
    }
    const requestUpdate = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    on(window, "scroll", requestUpdate, { passive: true });
    on(window, "resize", requestUpdate);
    update();

    /* ---------- Reveal on scroll, staggered across each row ---------- */
    const reveals = all(".reveal");
    const settle = (el: HTMLElement) => {
      REVEAL_CLASSES.forEach((c) => el.classList.remove(c));
      el.style.removeProperty("--d");
    };
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => { el.classList.add("seen"); settle(el); });
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("in", "seen");
          const delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
          // Hand the element back to its own hover transitions once it has arrived
          later(() => settle(el), delay + 1000);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      // Stagger: count the earlier reveal siblings sitting on the same row (all reads, then all writes).
      const tops = new Map<HTMLElement, number>(reveals.map((el) => [el, el.offsetTop]));
      const befores = reveals.map((el) => {
        let before = 0;
        const top = tops.get(el);
        let sib = el.previousElementSibling as HTMLElement | null;
        while (sib) {
          if (sib.classList.contains("reveal") && (tops.get(sib) ?? sib.offsetTop) === top) before++;
          sib = sib.previousElementSibling as HTMLElement | null;
        }
        return before;
      });
      reveals.forEach((el, i) => {
        if (befores[i]) el.style.setProperty("--d", Math.min(befores[i], 5) * 90 + "ms");
        io.observe(el);
      });
      cleanups.push(() => io.disconnect());
    }

    /* ---------- Animated counters ---------- */
    if (!reduce && "IntersectionObserver" in window) {
      const runCounter = (el: HTMLElement) => {
        const target = parseFloat(el.getAttribute("data-count") || "0");
        const suffix = el.getAttribute("data-suffix") || "";
        const dur = 1800;
        let start: number | null = null;
        const step = (ts: number) => {
          if (!alive) return;
          if (start === null) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4))) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      const co = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { runCounter(en.target as HTMLElement); co.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      all("[data-count]").forEach((c) => co.observe(c));
      cleanups.push(() => co.disconnect());
    }

    /* ---------- Hero: rotating word ---------- */
    const rot = document.querySelector<HTMLElement>(".rotator");
    if (rot && !reduce) {
      const words = (rot.getAttribute("data-words") || "").split(",");
      const word = rot.querySelector<HTMLElement>(".w");
      let wi = 0;
      if (word && words.length > 1) {
        const timer = window.setInterval(() => {
          if (document.hidden) return;
          word.classList.remove("in");
          word.classList.add("out");
          later(() => {
            wi = (wi + 1) % words.length;
            word.textContent = words[wi];
            word.classList.remove("out");
            void word.offsetWidth;
            word.classList.add("in");
          }, 320);
        }, 2600);
        cleanups.push(() => window.clearInterval(timer));
      }
    }

    if (finePointer && !reduce) {
      /* ---------- Hero: glow follows the cursor, orbit drifts against it ---------- */
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        let hraf = 0, hx = 0, hy = 0;
        on(hero, "pointermove", ((e: PointerEvent) => {
          hx = e.clientX; hy = e.clientY;
          if (hraf) return;
          hraf = requestAnimationFrame(() => {
            hraf = 0;
            const r = hero.getBoundingClientRect();
            hero.classList.add("has-pointer");
            hero.style.setProperty("--gx", (hx - r.left).toFixed(0) + "px");
            hero.style.setProperty("--gy", (hy - r.top).toFixed(0) + "px");
            hero.style.setProperty("--px", ((hx - r.left) / r.width - 0.5).toFixed(3));
            hero.style.setProperty("--py", ((hy - r.top) / r.height - 0.5).toFixed(3));
          });
        }) as EventListener);
        on(hero, "pointerleave", () => {
          hero.classList.remove("has-pointer");
          hero.style.setProperty("--px", "0");
          hero.style.setProperty("--py", "0");
        });
      }

      /* ---------- Cards: spotlight under the cursor ---------- */
      on(document, "pointermove", ((e: PointerEvent) => {
        const target = e.target as Element | null;
        const t = target && target.closest ? target.closest<HTMLElement>(SPOT) : null;
        if (!t) return;
        const r = t.getBoundingClientRect();
        t.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
        t.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
      }) as EventListener, { passive: true });

      /* ---------- Product cards: 3D tilt ---------- */
      all("[data-tilt]").forEach((el) => {
        on(el, "pointermove", ((e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.classList.add("tilt-on");
          el.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
          el.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
        }) as EventListener);
        on(el, "pointerleave", () => {
          el.classList.remove("tilt-on");
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        });
      });

      /* ---------- Magnetic buttons ---------- */
      all("[data-magnetic]").forEach((b) => {
        on(b, "pointermove", ((e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          b.style.transform = "translate(" + (x * 0.22).toFixed(1) + "px," + (y * 0.32).toFixed(1) + "px)";
        }) as EventListener);
        on(b, "pointerleave", () => { b.style.transform = ""; });
      });
    }

    // The new page is on screen and wired up: let the page fade play.
    settlePageTransition();

    return () => {
      alive = false;
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return (
    <>
      <button
        ref={toTop}
        className="to-top"
        type="button"
        aria-label="Back to top"
        onClick={() => {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }}
      >
        <Icon name="up" />
      </button>
      <div ref={bar} className="scroll-progress" aria-hidden="true" />
    </>
  );
}
