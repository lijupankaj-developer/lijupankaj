import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Contact, Arrow } from "@/components/public/identity";
import { getPublishedSnapshot } from "@/lib/cms/snapshot";
import { pageMetadata, serializeJsonLd, siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";
const title = "AI Workflows for Graphic Design & Creative Production";
const description =
  "AI tools and internal web apps built by Liju Pankaj in Dubai: artwork preflight, image processing, EDM and presentation automation, CRM, HR and estimating.";
export const metadata = pageMetadata(title, description, "/ai-workflows");

const examples: Record<string, string> = {
  "vector-guard":
    "A logo can look sharp on a monitor and still contain a bitmap that breaks up on an exhibition wall. I built VectorGuard AI so a designer can check a whole folder for embedded raster images and colour spaces before sending artwork to production.",
  estimator:
    "Preparing a quote often means organising the same project details over and over. I built an estimating tool with Codex, Lovable.dev and large language models to help put that information together for a proposal.",
  "bg-remover":
    "For a retail campaign, a designer might need dozens of product photographs on matching square canvases. I helped design a batch workflow that removes the backgrounds, upscales the images and prepares the square outputs.",
  "idea-hub":
    "A list of first ideas is a long way from a creative strategy. I helped design a sequence of prompts that lets the team develop an initial thought into a more structured direction for a brief.",
};

export default async function Workflows() {
  const { sections } = await getPublishedSnapshot();
  if (!sections.visibility.innovation) notFound();
  const { apps, accessNote } = sections.innovation;
  const ordered = [...apps].sort((a, b) => Number(Boolean(examples[b.id])) - Number(Boolean(examples[a.id])));
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: siteUrl + "/ai-workflows",
    author: { "@type": "Person", name: "Liju Pankaj", "@id": siteUrl + "/#person", url: siteUrl },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ordered.map((app, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareApplication",
          name: app.name,
          description: app.purpose,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: siteUrl + "/ai-workflows#" + app.id,
          creator: { "@id": siteUrl + "/#person" },
        },
      })),
    },
  };
  return (
    <div className="public-site" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
      <Header sections={sections} />
      <main className="wrap study">
        <Link className="inline" href="/#innovation">
          <Arrow direction="back" />
          Liju Pankaj · Portfolio
        </Link>
        <p className="meta">Creative technology · {sections.hero.location}</p>
        <h1>AI workflows for design teams.</h1>
        <p className="lead">
          At Eleven777 in Dubai, I design and build AI tools, automation and internal web applications
          for designers, account teams and operations. These examples describe my role in each project.
          The applications themselves are private.
        </p>
        <nav className="index" aria-label="Tools">
          {ordered.map((a) => (
            <a key={a.id} href={"#" + a.id}>
              {a.name}
            </a>
          ))}
        </nav>
        {ordered.map((a, i) => (
          <article className="workflow split" id={a.id} key={a.id}>
            <div>
              <p className="meta">Tool {String(i + 1).padStart(2, "0")}</p>
              <h2>{a.name}</h2>
              <ul className="tags">
                {a.technologies.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="copy">{examples[a.id] ?? a.purpose}</p>
              <h3>What it solves</h3>
              <p>{a.problem}</p>
              <h3>My contribution</h3>
              <p>{a.contribution}</p>
              <details>
                <summary>Internal access</summary>
                <p>{accessNote}</p>
                <a className="inline" href={a.url} target="_blank" rel="noopener noreferrer">
                  Open private application <Arrow />
                </a>
              </details>
            </div>
          </article>
        ))}
      </main>
      <Contact sections={sections} />
    </div>
  );
}
