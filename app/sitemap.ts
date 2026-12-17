import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { BLOG_POSTS } from "@/lib/blog";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();
  const staticRoutes: Array<{ path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }> = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/agendamiento", priority: 0.9, freq: "weekly" },
    { path: "/servicios", priority: 0.9, freq: "monthly" },
    { path: "/modalidades-de-atencion", priority: 0.8, freq: "monthly" },
    { path: "/quienes-somos", priority: 0.7, freq: "monthly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/contacto", priority: 0.6, freq: "monthly" },
    { path: "/privacidad", priority: 0.2, freq: "yearly" },
  ];
  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...SERVICES.map((s) => ({
      url: `${base}/servicios/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...BLOG_POSTS.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(`${p.date}T12:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
