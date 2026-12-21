import type { MetadataRoute } from "next";
import { getPublishedSnapshot } from "@/lib/cms/snapshot";
import { siteUrl } from "@/lib/seo";
import { projectImageSrc } from "@/content/code-projects";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { sections, projects } = await getPublishedSnapshot();
  const pages: MetadataRoute.Sitemap = [{ url: siteUrl + "/" }];
  if (sections.visibility.innovation) pages.push({ url: siteUrl + "/ai-workflows" });
  if (sections.visibility.portfolio)
    for (const p of projects) {
      pages.push({
        url: siteUrl + "/work/" + p.slug,
        images: p.images.map((i) => siteUrl + projectImageSrc(i)),
      });
    }
  return pages;
}
