import type { MetadataRoute } from "next";

const SITE_URL = "https://deetzo.com";

/**
 * `force-static` keeps this a build-time route handler, which is what
 * `output: "export"` requires — it emits a real `out/sitemap.xml`.
 */
export const dynamic = "force-static";

type Route = {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const routes: Route[] = [
  { path: "/", lastModified: "2026-12-17", changeFrequency: "weekly", priority: 1 },
  { path: "/features", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.9 },
  { path: "/pricing", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.9 },
  { path: "/manufacturing-erp", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.9 },
  { path: "/trading-erp", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services-erp", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.9 },
  { path: "/demo", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", lastModified: "2026-12-17", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", lastModified: "2026-10-17", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: "2026-12-17", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
