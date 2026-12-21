import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header, Contact, Arrow } from "@/components/public/identity";
import { getPublishedSnapshot } from "@/lib/cms/snapshot";
import { projectImageSrc } from "@/content/code-projects";
import { pageMetadata, projectData, serializeJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
async function study({ params }: Props) {
  const { slug } = await params;
  const { sections, projects } = await getPublishedSnapshot();
  const project = projects.find((p) => p.slug === slug);
  if (!sections.visibility.portfolio || !project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return { sections, project, next };
}
export async function generateMetadata(props: Props) {
  const { project: p } = await study(props);
  const cover = p.images.find((i) => i.isCover) ?? p.images[0];
  const title = p.category && p.name.length < 30 ? p.name + " · " + p.category.name : p.name;
  return pageMetadata(
    title,
    p.overview,
    `/work/${p.slug}`,
    cover ? projectImageSrc(cover) : undefined,
  );
}
export default async function CaseStudy(props: Props) {
  const { sections, project: p, next } = await study(props);
  return (
    <div className="public-site" id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({ "@context": "https://schema.org", ...projectData(p) }),
        }}
      />
      <Header sections={sections} />
      <main className="wrap study">
        <Link className="inline" href="/#work">
          <Arrow direction="back" />
          All work
        </Link>
        <p className="meta">
          {p.category?.name} · {p.year}
        </p>
        <h1>{p.name}</h1>
        <p className="lead">{p.overview}</p>
        <dl className="credits">
          {[
            ["Client", p.client],
            ["Role", p.role],
            ["Contribution", p.contribution],
            ["Deliverables", p.deliverables.join(" · ")],
          ].map(([label, info]) =>
            info ? (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{info}</dd>
              </div>
            ) : null,
          )}
        </dl>
        {p.images.map((i, index) => (
          <figure key={i.id}>
            <Image
              src={projectImageSrc(i)}
              width={i.media.width ?? 1600}
              height={i.media.height ?? 1000}
              alt={i.alt}
              sizes="(max-width: 1300px) 92vw, 1200px"
              loading={index === 0 ? "eager" : "lazy"}
            />
            {i.caption && <figcaption>{i.caption}</figcaption>}
          </figure>
        ))}
        {next !== p && (
          <a className="inline" href={`/work/${next.slug}`}>
            Next project · {next.name}
            <Arrow direction="forward" />
          </a>
        )}
      </main>
      <Contact sections={sections} />
    </div>
  );
}
