"use client";

import { useRouter } from "next/navigation";
import { startTransition, type ComponentProps, type MouseEvent } from "react";
import { navigateWithTransition } from "@/lib/page-transition";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Internal link: client-side navigation with the site's page fade. Use for every internal link.
 *
 * It is a plain <a> driven by the Next.js router rather than next/link. next/link preloads every
 * link on screen as soon as the page opens (dozens here); this preloads the target page only when
 * the visitor points at, focuses or touches the link, which keeps the first load light.
 */
export default function TLink({ href, onClick, onPointerEnter, onFocus, onTouchStart, ...rest }: Props) {
  const router = useRouter();

  const samePage = () => {
    const url = new URL(href, window.location.href);
    const trim = (p: string) => p.replace(/\/+$/, "");
    return url.origin === window.location.origin && trim(url.pathname) === trim(window.location.pathname);
  };
  const warm = () => { if (!samePage()) router.prefetch(href); };

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (samePage()) return; // a jump within the page: let the browser scroll
    e.preventDefault();
    navigateWithTransition(() => startTransition(() => router.push(href)));
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      onPointerEnter={(e) => { onPointerEnter?.(e); warm(); }}
      onFocus={(e) => { onFocus?.(e); warm(); }}
      onTouchStart={(e) => { onTouchStart?.(e); warm(); }}
      {...rest}
    />
  );
}
