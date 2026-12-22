import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EHK Global Solutions",
    short_name: "EHK",
    description: "Management consulting for businesses, public institutions and NGOs.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3F5F3",
    theme_color: "#1F3D2B",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
