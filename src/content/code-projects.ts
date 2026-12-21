import type { PublicProject, PublicProjectImage, PublishedSnapshot } from "@/types/cms";

// Projects kept in code (Dec 2026) while the CMS cannot be edited. Their images are
// static files in /public; move them into the CMS and delete this file when possible.
const dir = "/work/eleven777-ui-ux/";
const image = (id: number, file: string, width: number, height: number, alt: string, caption: string, isCover = false): PublicProjectImage => ({
  id: -id, src: dir + file, alt, caption, focalX: 50, focalY: 50, isCover, position: id,
  media: { id: -id, fileName: file, storagePath: "", alt, width, height, mimeType: "image/jpeg", variants: {} }
});

const eleven777UiUx: PublicProject = {
  id: -1,
  slug: "eleven777-websites-internal-apps",
  name: "Websites & Internal Apps",
  client: "Eleven777 and its clients",
  year: "2026",
  category: null,
  overview: "Recent UI/UX work at Eleven777: client websites for Rove Home Muscat Central, Hungry Wolves and The Reformatory Lab, and the interfaces for Eleven777’s own internal tools, including Speaker and Panel automation, HR and Leave.",
  role: "UI/UX design and front-end build, working with the Eleven777 team.",
  contribution: "Designed page layouts, navigation and responsive behaviour for the client websites, and designed the screens and workflows for the internal applications staff use every day.",
  deliverables: ["Website UI/UX", "Responsive layouts", "Bilingual pages", "Internal app interfaces", "Front-end build"],
  featured: true,
  position: -1,
  images: [
    image(1, "cover.jpg", 1600, 1000, "Website designs for Rove Home Muscat Central, Hungry Wolves and The Reformatory Lab", "", true),
    image(2, "rove-home-muscat-central.jpg", 1600, 1000, "Rove Home Muscat Central microsite homepage", "Rove Home Muscat Central — property microsite in English and Arabic."),
    image(3, "hungry-wolves.jpg", 1600, 1000, "Hungry Wolves restaurant website homepage", "Hungry Wolves — restaurant website with menu and nutrition information."),
    image(4, "reformatory-lab.jpg", 1600, 1000, "The Reformatory Lab coffee website homepage", "The Reformatory Lab — illustrated coffee brand website."),
    image(5, "internal-apps.jpg", 1600, 700, "Sign-in screens of Eleven777 internal apps: ERP and HR, Leave calendar and Panel Studio", "Eleven777 internal apps — HR, Leave and Speaker and Panel automation. Private; staff access only.")
  ]
};

export function withCodeProjects(snapshot: PublishedSnapshot): PublishedSnapshot {
  if (snapshot.projects.some((p) => p.slug === eleven777UiUx.slug)) return snapshot;
  const category = snapshot.categories.find((c) => /ui\s*\/\s*ux/i.test(c.name)) ?? null;
  const project = { ...eleven777UiUx, category: category && { id: category.id, name: category.name, slug: category.slug } };
  return { ...snapshot, projects: [project, ...snapshot.projects] };
}

export const projectImageSrc = (i: PublicProjectImage) => i.src ?? `/api/media/${i.media.id}`;
