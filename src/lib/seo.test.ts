import { describe, expect, it } from "vitest";
import { defaultSnapshot } from "@/content/defaults";
import {
  buildStructuredData,
  seoDescription,
  seoMetadata,
  seoTitle,
  serializeJsonLd,
  siteUrl,
} from "@/lib/seo";

describe("portfolio SEO", () => {
  it("targets the AI workflow and creative technology position and canonical domain", () => {
    expect(seoTitle).toBe("Liju Pankaj | Creative Technologist & AI Workflow Specialist, Dubai");
    expect(seoDescription).toContain("AI tools");
    expect(seoMetadata.alternates?.canonical).toBe("/");
    expect(seoMetadata.robots).toMatchObject({ index: true, follow: true });
    expect(seoMetadata.openGraph).toMatchObject({ url: "/", siteName: "Liju Pankaj" });
  });

  it("keeps hidden content out of structured data", () => {
    const snapshot = structuredClone(defaultSnapshot);
    snapshot.sections.visibility.contact = false;
    snapshot.sections.visibility.skills = false;
    snapshot.sections.visibility.innovation = false;
    const json = serializeJsonLd(buildStructuredData(snapshot));
    expect(json).not.toMatch(/mailto:|TypeScript|ai-workflows/);
    expect(serializeJsonLd("</script>")).not.toContain("<");
  });

  it("describes the person and visible portfolio without unsupported projects", () => {
    const snapshot = {
      ...defaultSnapshot,
      publishedAt: "2026-08-27T09:29:28.586Z",
      sections: {
        ...defaultSnapshot.sections,
        hero: { ...defaultSnapshot.sections.hero, profileMediaId: 63 },
      },
    };
    const json = serializeJsonLd(buildStructuredData(snapshot));
    expect(json).toContain('"@type":"ProfilePage"');
    expect(json).toContain('"@type":"Person"');
    expect(json).toContain(`${siteUrl}/liju-pankaj-portrait-2026-12.jpg`);
    expect(json).not.toMatch(/Fujifilm|FEAST Brochure|RASASI Presentation|ENBD EDM Generator/i);
    expect(json).not.toContain("<");
    expect(json).toContain('"jobTitle":"Creative Technologist & AI Workflow Specialist"');
    expect(json).toContain('"ERP Systems"');
    expect(json).not.toMatch(/worksFor|nebulix|eleven777/i);
  });
});
