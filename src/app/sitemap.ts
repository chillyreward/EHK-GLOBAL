import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

// Sitemap URLs must be absolute, so nothing is listed until NEXT_PUBLIC_SITE_URL is set.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const paths = ["/", "/about/", "/services/", ...services.map((s) => `/services/${s.slug}/`), "/contact/", "/privacy/"];
  return paths.map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
