/**
 * Page-to-page fade, matching the static site's `@view-transition` effect.
 * The browser snapshots the old page, we navigate, and the new page fades in
 * (animations are defined in globals.css under ::view-transition-old/new(root)).
 */
let finish: (() => void) | null = null;

/** Called once the new route has rendered (see SiteEffects). */
export function settlePageTransition() {
  if (finish) {
    const done = finish;
    finish = null;
    done();
  }
}

export function navigateWithTransition(go: () => void) {
  const d = document as Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof d.startViewTransition !== "function" || reduced || finish) {
    go();
    return;
  }
  d.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        // Never hold the screen for long if the next page is slow to arrive.
        const timer = window.setTimeout(() => { finish = null; resolve(); }, 1200);
        finish = () => { window.clearTimeout(timer); resolve(); };
        go();
      })
  );
}
