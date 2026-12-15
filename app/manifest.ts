import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yaa Creations — Custom Software Development Company",
    short_name: "Yaa Creations",
    description: "AI-driven custom software, mobile apps and web applications. We Make IT Happen.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2e7dc5",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
