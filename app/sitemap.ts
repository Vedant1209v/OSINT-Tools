import { MetadataRoute } from "next";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://osinthub.example.com";
  const staticRoutes = ["", "/tools", "/categories", "/blog", "/about", "/contact", "/dashboard"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const toolRoutes = tools.map((t) => ({ url: `${base}/tools/${t.slug}`, lastModified: new Date() }));
  const categoryRoutes = categories.map((c) => ({ url: `${base}/categories/${c.slug}`, lastModified: new Date() }));
  const postRoutes = blogPosts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date(p.publishedAt) }));

  return [...staticRoutes, ...toolRoutes, ...categoryRoutes, ...postRoutes];
}
