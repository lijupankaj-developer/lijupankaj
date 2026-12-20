import Image from "next/image";
import type { SiteSections } from "@/types/cms";
import { ScrollProgress } from "./scroll-progress";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function Arrow({ direction = "up" }: { direction?: "up" | "down" | "back" | "forward" }) {
  return (
    <svg
      className={`arrow ${direction}`}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
export function Star() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.6"
    >
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <path key={a} d="M20 0v40" transform={`rotate(${a} 20 20)`} />
      ))}
    </svg>
  );
}

export function Header({ sections, home = false }: { sections: SiteSections; home?: boolean }) {
  const { navigation, visibility } = sections;
  const path = home ? "" : "/";
  const visible: Record<string, boolean> = {
    ...visibility,
    about: visibility.profile,
    work: visibility.portfolio,
  };
  const nav = navigation.items
    .filter((i) => i.visible && visible[i.href.slice(1)] !== false && i.href !== "#contact")
    .map((i) => (
      <a key={i.id} href={path + i.href}>
        {i.label}
      </a>
    ));
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a href={home ? "#top" : "/"} className="wordmark" aria-label="Liju Pankaj, home">
          <svg viewBox="0 0 51 39" aria-hidden="true" width="55" height="42">
            <path
              fill="currentColor"
              d="M1 2h8v27h10v8H1zM13 2h20a12 12 0 0 1 0 24h-4v11h-8V18h12a4 4 0 0 0 0-8H13Z"
            />
            <circle cx="40" cy="33" r="4.6" fill="var(--accent)" />
          </svg>
        </a>
        <nav aria-label="Primary navigation">{nav}</nav>
        <div className="header-tools">
          <ThemeToggle />
          {visibility.contact && navigation.items.some((i) => i.visible && i.href === "#contact") && (
            <a className="button compact" href={path + "#contact"}>
              Let’s talk <Arrow />
            </a>
          )}
          <MobileNav>{nav}</MobileNav>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}

// Portrait set in code (Dec 2026) while the CMS photo cannot be changed; it
// overrides hero.profileMediaId until the CMS controls the photo again.
export const portraitUrl = "/liju-pankaj-portrait-2026-12.jpg";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Portrait({ hero }: { hero: SiteSections["hero"] }) {
  const cutout = false;
  return (
    <div className="portrait">
      <svg viewBox="0 0 600 600" className="orbit" aria-hidden="true" fill="none">
        <defs>
          {/* Clip is specific to the current CMS portrait. Other photos use the round crop. */}
          <clipPath id="portrait-mask" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.000814996 .000886525)"
              d="M0 976Q32 962 108 945Q165 929 306 877L355 831Q383 785 401 782Q384 744 379 702Q353 696 376 654L378 606Q353 548 373 499L388 492L378 473L393 447L389 400L373 374L380 368L369 348L378 340L371 303L397 282L374 274L372 241L386 234L382 217L407 204L420 177L442 173L478 144L483 133L517 128L524 113L555 111L577 76L593 84L629 70L660 76L684 62L721 70L729 64L754 86L791 92L821 142L843 145L852 164L886 185L928 229L945 265L956 285L955 308L968 325L960 365L943 379L949 393L927 423L911 500Q950 479 948 542Q950 576 933 647Q957 709 906 714Q889 767 829 841L873 918Q993 966 1115 1033Q1157 1057 1174 1128H0Z"
            />
          </clipPath>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="1.55" fill="currentColor" />
          </pattern>
        </defs>
        <path d="M30 128h185v187H30zM401 340h172v165H401z" fill="url(#dots)" opacity=".45" />
        <g stroke="currentColor" strokeWidth="1" opacity=".54">
          <circle cx="300" cy="300" r="265" strokeDasharray="3 6" />
          <circle cx="300" cy="300" r="247" />
          <path d="M300 11v44M300 545v44M14 300h47M539 300h47M90 83h22m-11-11v22M495 522h22m-11-11v22M536 201h20m-10-10v20" />
        </g>
        <g fill="var(--accent)">
          <circle cx="84" cy="453" r="9" />
          <circle cx="563" cy="300" r="5" />
        </g>
      </svg>
      <div className={cutout ? "photo cutout" : "photo"}>
        <Image
          src={portraitUrl}
          alt="Liju Pankaj"
          width={1122}
          height={1122}
          preload
          sizes="(max-width: 760px) 82vw, (max-width: 1440px) 39vw, 555px"
        />
      </div>
      <span className="portrait-star">
        <Star />
      </span>
    </div>
  );
}

export function Contact({ sections }: { sections: SiteSections }) {
  const { contact, footer } = sections;
  return (
    <>
      {sections.visibility.contact && (
        <section id="contact" className="contact">
          <div className="wrap">
            <p className="availability">{contact.eyebrow}</p>
            <h2>{contact.heading}</h2>
            <div className="contact-links">
              <a className="button" href={`mailto:${contact.email}`}>
                {contact.buttonLabel} <Arrow />
              </a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              <span>{contact.location}</span>
            </div>
          </div>
        </section>
      )}
      <footer className="wrap">
        <span>
          © {new Date().getFullYear()} {footer.copyright}
        </span>
        <span>{footer.descriptor}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
