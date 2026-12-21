"use client";

import Image from "next/image";
import { useState } from "react";
import type { PublicProject } from "@/types/cms";
import { projectImageSrc } from "@/content/code-projects";

type Props = { projects: PublicProject[]; categories: Array<{ id: number; name: string; slug: string }> };

export function PortfolioGallery({ projects, categories }: Props) {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((p) => filter === "all" || filter === p.category?.slug);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter portfolio projects">
        {[{ slug: "all", name: "All work" }, ...categories].map((c) => (
          <button
            type="button"
            key={c.slug}
            aria-pressed={filter === c.slug}
            onClick={() => setFilter(c.slug)}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="projects" aria-live="polite">
        {visible.map((p) => {
          const cover = p.images.find((i) => i.isCover) ?? p.images[0];
          return (
            <a key={p.id} href={`/work/${p.slug}`} className="project">
              <div className="cover">
                {cover ? (
                  <Image
                    src={projectImageSrc(cover)}
                    width={cover.media.width ?? 1600}
                    height={cover.media.height ?? 1000}
                    sizes="(max-width: 700px) 94vw, (max-width: 1000px) 46vw, 31vw"
                    alt={cover.alt}
                    style={{ objectPosition: `${cover.focalX}% ${cover.focalY}%` }}
                  />
                ) : (
                  "Image coming soon"
                )}
              </div>
              <p className="meta">{p.category?.name ?? "Selected work"}</p>
              <h3>
                {p.name} <span aria-hidden="true">↗</span>
              </h3>
            </a>
          );
        })}
      </div>
    </>
  );
}
