import type { Metadata } from "next";
import type { PublishedSnapshot, PublicProject } from "@/types/cms";
import { projectImageSrc } from "@/content/code-projects";

// Homepage portrait file in /public (also used by the Portrait component).
export const portraitUrl = "/liju-pankaj-portrait-2026-12.jpg";

export const siteUrl = "https://lijupankaj.com";
export const siteName = "Liju Pankaj";
export const seoTitle = "Liju Pankaj | Creative Technologist & AI Workflow Specialist, Dubai";
export const seoDescription =
  "Liju Pankaj is a creative technologist and AI workflow specialist in Dubai, UAE, building AI tools, web apps and automation for creative teams. Open to new roles.";
const personId = siteUrl + "/#person";
// Last time the profile content was changed in code.
const codeUpdatedAt = "2026-12-21T10:45:00+04:00";
const shareImage = "/liju-pankaj-share-2026-12.jpg";

export function pageMetadata(title: string, description: string, path: string, image = shareImage): Metadata {
  const full = path === "/" ? title : title + " | " + siteName;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName,
      type: path === "/" ? "profile" : "website",
      locale: "en_AE",
      images: [{ url: image, alt: full, ...(image === shareImage ? { width: 1200, height: 630 } : {}) }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
export const seoMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata(seoTitle, seoDescription, "/"),
  verification: { google: "K3vfpjnMCykJ6aVvxA3GO3srz3Xra49_9NXiV0t1nsk" },
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "Design and technology",
  icons: [
    { rel: "icon", url: "/favicon.svg", type: "image/svg+xml" },
    { rel: "icon", url: "/favicon.png", type: "image/png" },
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export function projectData(project: PublicProject) {
  const url = siteUrl + "/work/" + project.slug;
  const cover = project.images.find((i) => i.isCover) ?? project.images[0];
  return {
    "@type": "CreativeWork",
    "@id": url + "#project",
    url,
    name: project.name,
    description: project.overview,
    dateCreated: /^\d{4}$/.test(project.year) ? project.year : undefined,
    genre: project.category?.name ?? "Design",
    contributor: { "@type": "Person", "@id": personId, name: siteName, url: siteUrl },
    image: cover ? siteUrl + projectImageSrc(cover) : undefined,
  };
}

export function buildStructuredData({ sections: s, projects, publishedAt }: PublishedSnapshot) {
  const { visibility: v, hero } = s;
  const image = siteUrl + portraitUrl;
  const skills = v.skills ? s.skills.groups.flatMap((g) => g.items) : [];
  const topics = v.expertise ? s.expertise.groups.flatMap((g) => [g.title, ...g.items]) : [];
  const work = v.portfolio
    ? projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: projectData(p) }))
    : [];
  const role = [hero.positioning, hero.supportingText].filter(Boolean).join(" ");
  const website = siteUrl + "/#website";
  const parts = [
    ...(work.length ? [{ "@id": siteUrl + "/#selected-work" }] : []),
    ...(v.innovation
      ? [{ "@type": "CollectionPage", url: siteUrl + "/ai-workflows", name: s.innovation.heading }]
      : []),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": website,
        url: siteUrl,
        name: siteName,
        inLanguage: "en-AE",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": siteUrl + "/#profile-page",
        url: siteUrl,
        name: seoTitle,
        description: seoDescription,
        // Google requires a full ISO 8601 date-time with a timezone here.
        dateModified:
          publishedAt && Date.parse(publishedAt) > Date.parse(codeUpdatedAt)
            ? new Date(publishedAt).toISOString()
            : codeUpdatedAt,
        isPartOf: { "@id": website },
        mainEntity: { "@id": personId },
        primaryImageOfPage: { "@type": "ImageObject", contentUrl: image },
        hasPart: parts,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteName,
        givenName: "Liju",
        familyName: "Pankaj",
        url: siteUrl,
        image,
        jobTitle: role,
        description: hero.introduction,
        email: v.contact ? "mailto:" + s.contact.email : undefined,
        homeLocation: { "@type": "Place", name: hero.location },
        knowsLanguage: v.education ? s.education.languages : undefined,
        knowsAbout: Array.from(new Set([...s.profile.pillars, ...skills, ...topics])),
        workLocation: { "@type": "Place", name: "Dubai, United Arab Emirates" },
        alumniOf: v.education
          ? Array.from(new Set(s.education.items.map((i) => i.institution))).map((name) => ({
              "@type": "EducationalOrganization",
              name,
            }))
          : undefined,
        hasOccupation: {
          "@type": "Occupation",
          name: role,
          occupationLocation: { "@type": "City", name: "Dubai" },
          skills,
        },
      },
      ...(work.length
        ? [
            {
              "@type": "ItemList",
              "@id": siteUrl + "/#selected-work",
              name: s.portfolio.heading,
              numberOfItems: work.length,
              itemListElement: work,
            },
          ]
        : []),
    ],
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
