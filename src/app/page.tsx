import { ExpertiseIcon } from "@/components/public/expertise-icon";
import { Arrow, Contact, Header, Portrait, Star } from "@/components/public/identity";
import { PortfolioGallery } from "@/components/public/portfolio-gallery";
import { getPublishedSnapshot } from "@/lib/cms/snapshot";
import { buildStructuredData, seoMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = seoMetadata;
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const snapshot = await getPublishedSnapshot();
  const { sections, projects, categories } = snapshot;
  const {
    visibility: show,
    hero,
    profile,
    expertise,
    skills,
    innovation,
    portfolio,
    experience,
    education,
    capabilities,
  } = sections;
  const sorted = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
  const filters = categories.filter((c) => projects.some((p) => p.category?.id === c.id));
  return (
    <div id="top" className="public-site">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildStructuredData(snapshot)) }}
      />
      <Header home sections={sections} />
      <main>
        <section className="hero wrap">
          <div className="intro">
            <p className="availability">{hero.eyebrow}</p>
            <h1>
              {hero.title}
              <span className="period">.</span>
            </h1>
            <p className="role">
              {hero.positioning} <strong>{hero.supportingText}</strong>
            </p>
            <p className="summary">{hero.introduction}</p>
            <div className="actions">
              {show.portfolio && (
                <a className="button" href="#work">
                  {hero.workButtonLabel} <Arrow direction="down" />
                </a>
              )}
              {show.contact && (
                <a className="button outline" href="#contact">
                  {hero.contactButtonLabel} <Arrow />
                </a>
              )}
            </div>
            <div className="location">
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.7" />
              </svg>
              {hero.location}
              <i />
              24 years of experience
            </div>
          </div>
          <Portrait hero={hero} />
        </section>
        {show.profile && (
          <div className="disciplines">
            <div className="wrap">
              {profile.pillars.map((p) => (
                <span key={p}>
                  <Star />
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
        {show.portfolio && (
          <section id="work" className="wrap block">
            <h2>{portfolio.heading}</h2>
            {portfolio.introduction && <p className="lead">{portfolio.introduction}</p>}
            {sorted.length ? (
              <PortfolioGallery projects={sorted} categories={filters} />
            ) : (
              <p>{portfolio.emptyMessage}</p>
            )}
          </section>
        )}
        {show.innovation && (
          <section id="innovation" className="ink">
            <div className="wrap block split">
              <div>
                <h2>{innovation.heading}</h2>
                <p className="lead">{innovation.introduction}</p>
                <a className="button" href="/ai-workflows">
                  Explore AI workflows <Arrow />
                </a>
              </div>
              <div className="tools">
                {innovation.apps
                  .filter((a) => a.featured)
                  .slice(0, 4)
                  .map((a, i) => (
                    <a key={a.id} href={`/ai-workflows#${a.id}`}>
                      <small>0{i + 1}</small>
                      <div>
                        <h3>{a.name}</h3>
                        <p>{a.purpose}</p>
                      </div>
                      <Arrow />
                    </a>
                  ))}
              </div>
            </div>
          </section>
        )}
        {show.profile && (
          <section id="about" className="wrap block split">
            <h2>{profile.heading}</h2>
            <div>
              <p className="pull">{profile.lead}</p>
              {profile.paragraphs.map((p) => (
                <p className="copy" key={p}>
                  {p}
                </p>
              ))}
              {show.expertise && (
                <a className="inline" href="#expertise">
                  {hero.primaryButtonLabel}
                  <Arrow direction="down" />
                </a>
              )}
            </div>
          </section>
        )}
        {show.skills && (
          <section id="skills" className="wrap block split">
            <div>
              <h2>{skills.heading}</h2>
              <p className="lead">{skills.introduction}</p>
            </div>
            <div className="skill-list">
              {skills.groups.map((g) => (
                <article key={g.id}>
                  <h3>{g.name}</h3>
                  <ul className="tags">
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )}
        {show.experience && (
          <section id="experience" className="wrap block split">
            <h2>{experience.heading}</h2>
            <div className="history">
              {experience.items.map((e) => (
                <article key={e.id}>
                  <p className="meta">
                    {e.period} · {e.location}
                  </p>
                  <h3>{e.title}</h3>
                  <b>{e.company}</b>
                  <p>{e.summary}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        {show.expertise && (
          <section id="expertise" className="wrap block">
            <h2>{expertise.heading}</h2>
            {expertise.introduction && <p className="lead">{expertise.introduction}</p>}
            <div className="expertise">
              {expertise.groups.map((g) => (
                <details key={g.id}>
                  <summary>
                    <ExpertiseIcon name={g.icon} />
                    <h3>{g.title}</h3>
                  </summary>
                  <p>{g.summary}</p>
                  <ul>
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>
        )}
        {show.capabilities && (
          <section id="capabilities" className="wrap block">
            <h2>{capabilities.heading}</h2>
            <div className="expertise">
              {capabilities.items.map((c) => (
                <article key={c.id}>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                </article>
              ))}
            </div>
            <ul className="tags">
              {capabilities.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}
        {show.education && (
          <section id="education" className="wrap block">
            <h2>{education.heading}</h2>
            <div className="education">
              {education.items.map((e) => (
                <article key={e.id}>
                  <h3>{e.qualification}</h3>
                  <p>{e.institution}</p>
                </article>
              ))}
              <article>
                <h3>Languages</h3>
                <p>{education.languages.join(" · ")}</p>
              </article>
            </div>
          </section>
        )}
      </main>
      <Contact sections={sections} />
    </div>
  );
}
