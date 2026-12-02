import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { caseStudies } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", ...caseStudies.map((study) => `/${study.slug}`)];
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
