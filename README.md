# Yaa Creations website (Next.js)

The site is built with Next.js 16 (App Router, TypeScript) and exported as plain static files.
There is no backend and no API: the contact form opens the visitor's email app.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (first time only) |
| `npm run dev` | Work on the site at http://localhost:3000 with live reload |
| `npm run build` | Build the finished site into the `out/` folder |
| `npm run preview` | Serve `out/` locally to check the finished build |

## Publishing

Run `npm run build`, then upload **the contents of `out/`** to the web host (any static host works).
The build needs internet access once, to download the two fonts; after that the site serves them itself.

If the site ever moves to a different address, change `SITE_URL` in `lib/site.ts` and rebuild.
It is used for canonical links, the sitemap and social-share cards.

## Where things live

| To change | Edit |
| --- | --- |
| Services, products, phone, emails, social links | `lib/site.ts` |
| Home page | `app/page.tsx` |
| Other pages | `app/about`, `app/services`, `app/products`, `app/gallery`, `app/blog`, `app/contact` (each has a `page.tsx`) |
| Header, footer | `components/Header.tsx`, `components/Footer.tsx` |
| Founder, press, product cards, tech stack sections | `components/sections.tsx` |
| Gallery photos and filters | `components/Gallery.tsx` (images in `public/assets/img/gallery/`) |
| Colours, layout, animations (CSS) | `app/globals.css` |
| Scroll and hover motion (script) | `components/SiteEffects.tsx` |
| Page titles, descriptions, structured data | `metadata` at the top of each `page.tsx`, helpers in `lib/seo.ts` |
| Sitemap, robots.txt | `app/sitemap.ts`, `app/robots.ts` |

Founder photo: save it as `public/assets/img/founder.jpg` and rebuild. It replaces the "EA" placeholder automatically.

## Notes

- `legacy-static/` is the previous plain HTML version of the site, kept for reference. It is not part of the build and can be deleted once it is no longer needed.
- `scripts/fix-export.mjs` runs automatically after each build. It works around a Next.js issue on Windows where page-preload files are written under the wrong name.
- Use `TLink` (`components/TLink.tsx`) instead of `next/link` for internal links, so the page-to-page fade keeps working.
# yaa-site
