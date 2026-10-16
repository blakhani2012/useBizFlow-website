import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const routes = ["", "/features", "/demo", "/pricing", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `https://deetzo.com${path || "/"}`,
    lastModified: new Date("2026-10-17"),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
