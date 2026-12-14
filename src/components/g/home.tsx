import { useState } from "react";
import { Link } from "react-router-dom";
import { PiArrowRight, PiArrowUpRight, PiCopy, PiCheck } from "react-icons/pi";
import { projects, type Project } from "../../data/projects";
import { EMAIL, SOCIALS } from "../links";
import ResumeLink from "../resume";

const IMG = `${import.meta.env.BASE_URL}img/`;

/** In-page jump that leaves the router's URL alone. */
const jump = (id: string) => (e: React.MouseEvent) => {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
};

/* Projects with an in-site case study lead; the rest go to "More work". */
const FEATURED = ["vise", "flex-academy", "assist-now", "mindful-moments"];
const featured = FEATURED.map(s => projects.find(p => p.slug === s)).filter(Boolean) as Project[];
const more = projects.filter(p => !FEATURED.includes(p.slug));

/** A project link: in-site case study first, otherwise the external page. */
function ProjectLink({ p, className, children }: { p: Project; className?: string; children: React.ReactNode }) {
  if (p.caseStudy) return <Link to={p.caseStudy} className={className}>{children}</Link>;
  if (p.link) return (
    <a href={p.link} target="_blank" rel="noopener noreferrer" className={className}>
      {children}<span className="sr-only"> (opens Behance in a new tab)</span>
    </a>
  );
  return <span className={className}>{children}</span>;
}

/* ── 1. Hero ─────────────────────────────────────────────── */
function Hero() {
  const covers = featured.slice(0, 3);
  return (
    <section className="g-hero" aria-labelledby="g-hero-title">
      <div className="g-orb" aria-hidden />
      <div className="g-wrap g-hero-in">
        <h1 id="g-hero-title" className="g-hero-title">
          <span className="g-hero-kicker">Vimal Kumar, UX Engineer who</span>
          <span className="g-hero-big">designs and&nbsp;builds.</span>
        </h1>

        <div className="g-hero-foot">
          <div className="g-hero-copy">
            <p className="g-lead">
              I take products from research and design systems through to production code in React and React Native.
              Right now that's VISE, an offline-first budgeting app in Android testing with real users.
            </p>
            <div className="g-actions">
              <a href="#work" onClick={jump("work")} className="g-btn g-btn--accent">See the work <PiArrowRight aria-hidden /></a>
              <ResumeLink className="g-btn g-btn--ghost" label="Download resume" />
            </div>
            <p className="g-status"><span className="g-live" aria-hidden /> Open to UX, UI and UX engineering roles · Ireland</p>
          </div>

          <a href="#work" onClick={jump("work")} className="g-hero-reel" aria-label="Jump to selected work">
            {covers.map((p, i) => (
              <img key={p.slug} src={p.img} alt="" style={{ animationDelay: `${i * 4}s` }} loading={i ? "lazy" : "eager"} />
            ))}
            <span className="g-hero-reel-label">Selected work <PiArrowRight aria-hidden /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Selected work: cards that stack as you scroll ─────── */
function Work() {
  return (
    <section id="work" className="g-work" aria-labelledby="g-work-title">
      <div className="g-wrap">
        <header className="g-sec-head">
          <h2 id="g-work-title" className="g-display">Selected work</h2>
          <p className="g-sec-sub">Four in-depth case studies across fintech, web, enterprise and mobile. Each one shows the problem, the research and how it was built.</p>
        </header>

        <ol className="g-stack">
          {featured.map((p, i) => (
            <li key={p.slug} className="g-card" style={{ ["--i" as string]: i }}>
              <ProjectLink p={p} className="g-card-link">
                <div className="g-card-media">
                  <img src={p.img} alt={p.alt} loading="lazy" width="1440" height="900" />
                </div>
                <div className="g-card-body">
                  <p className="g-card-meta">
                    <span>{String(i + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}</span>
                    {p.status === "in-progress" && <span className="g-pill g-pill--live">In progress</span>}
                  </p>
                  <p className="g-card-tag">{p.tag}</p>
                  <h3 className="g-card-title">{p.title}</h3>
                  <p className="g-card-desc">{p.desc}</p>
                  <ul className="g-chips" aria-label="Skills">
                    {p.tags.map(t => <li key={t}>{t}</li>)}
                  </ul>
                  <dl className="g-facts">
                    <div><dt>Role</dt><dd>{p.role}</dd></div>
                    <div><dt>Year</dt><dd>{p.year}</dd></div>
                    <div><dt>Length</dt><dd>{p.duration}</dd></div>
                  </dl>
                  <span className="g-card-cta">Read case study <PiArrowRight aria-hidden /></span>
                </div>
              </ProjectLink>
            </li>
          ))}
        </ol>

        <div className="g-more">
          <h3 className="g-h3">More work</h3>
          <ul className="g-more-grid">
            {more.map(p => (
              <li key={p.slug}>
                <ProjectLink p={p} className="g-mini">
                  <img src={p.img} alt={p.alt} loading="lazy" />
                  <span className="g-mini-tag">{p.tag} · {p.year}</span>
                  <span className="g-mini-title">{p.title} <PiArrowUpRight aria-hidden /></span>
                  <span className="g-mini-role">{p.role}</span>
                </ProjectLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── 3. Where the work has lived ─────────────────────────── */
const SECTORS = [
  "Fintech", "Enterprise service desks", "Workplace planning", "Mobility",
  "Property & rentals", "Hospitality", "Automotive services", "Student wellbeing", "Smart home & IoT",
];
const PLACES = ["Infosys", "Aspira", "University of Limerick", "Peter's Restaurant", "AJ Auto Spa", "VISE"];

function Sectors() {
  return (
    <section className="g-sectors" aria-labelledby="g-sectors-title">
      <div className="g-wrap g-split">
        <div>
          <h2 id="g-sectors-title" className="g-display g-display--md">Real users, real constraints.</h2>
          <a href="#journey" onClick={jump("journey")} className="g-btn g-btn--soft">See the journey <PiArrowRight aria-hidden /></a>
        </div>
        <ul className="g-sector-list">
          {SECTORS.map(s => <li key={s}>{s}</li>)}
        </ul>
      </div>

      <div className="g-wrap">
        <p className="g-eyebrow">Where I've worked and studied</p>
        <ul className="g-places">
          {PLACES.map(n => <li key={n}>{n}</li>)}
        </ul>
      </div>

      <div className="g-wrap">
        <p className="g-statement">
          A designer with a computer-science core: research, interface design and production code, from India to Ireland.
        </p>
      </div>
    </section>
  );
}

/* ── 4. What I do: numbered rows ─────────────────────────── */
const SERVICES = [
  { title: "Research & Strategy", line: "Find the gap before choosing the solution.",
    points: ["User interviews and probe studies", "Journey maps and service blueprints", "Usability testing with real users"],
    img: "ride/iceberg.webp", alt: "Iceberg diagram from the ride-hailing research" },
  { title: "Interface & Design Systems", line: "Clear screens that people trust.",
    points: ["Prototyping in Figma", "Design systems and tokens", "Responsive, accessible UI"],
    img: "vise/components.webp", alt: "VISE component library" },
  { title: "Front-end Engineering", line: "Designs that survive production.",
    points: ["React and TypeScript", "React Native with Expo", "CI and end-to-end tests"],
    img: "vise/desktop.webp", alt: "VISE on desktop" },
  { title: "Data & Platforms", line: "Numbers people can act on.",
    points: ["Tableau and BI dashboards", "Data visualisation", "Cloud migration to GCP"],
    img: "assist/o-dash.webp", alt: "Assist Now analytics dashboard" },
];
const PRINCIPLES = ["Problem before technology", "Human before AI", "Purpose over novelty", "Evidence over assumptions"];

function Services() {
  return (
    <section id="services" className="g-services" aria-labelledby="g-services-title">
      <div className="g-wrap">
        <h2 id="g-services-title" className="g-display g-display--xl">What I do</h2>
        <ul className="g-principles" aria-label="How I look at a problem">
          {PRINCIPLES.map(p => <li key={p}>{p}</li>)}
        </ul>

        <ol className="g-rows">
          {SERVICES.map((s, i) => (
            <li key={s.title} className="g-row">
              <span className="g-row-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <div className="g-row-media">
                <img src={IMG + s.img} alt={s.alt} loading="lazy" />
              </div>
              <div className="g-row-body">
                <h3 className="g-row-title">{s.title}</h3>
                <p className="g-row-line">{s.line}</p>
                <ul className="g-row-points">{s.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── 5. Right now: update cards ──────────────────────────── */
const vise = projects.find(p => p.slug === "vise");
const UPDATES = [
  { tags: ["In progress", "Mobile"], title: "VISE V1 is in Android testing with real users.",
    img: "vise/dash.webp", to: vise?.caseStudy ?? "/work/vise", external: false },
  { tags: ["Engineering", "Open code"], title: "An offline-first Rust + SQLite core under a React Native UI.",
    img: "vise/flows.webp", to: "https://github.com/PassionChips/Vise", external: true },
  { tags: ["Availability", "Ireland"], title: "Open to UX, UI and UX engineering roles.",
    img: "vimal-bw.webp", to: "/#contact", external: false },
];

function Now() {
  return (
    <section id="right-now" className="g-now" aria-labelledby="g-now-title">
      <div className="g-wrap">
        <h2 id="g-now-title" className="g-display g-display--light">Right now</h2>
        <ul className="g-updates">
          {UPDATES.map(u => {
            const inner = (
              <>
                <div className="g-update-media"><img src={IMG + u.img} alt="" loading="lazy" /></div>
                <div className="g-update-body">
                  <ul className="g-tags">{u.tags.map(t => <li key={t} className="g-pill">{t}</li>)}</ul>
                  <p className="g-update-title">{u.title}</p>
                </div>
              </>
            );
            return (
              <li key={u.title}>
                {u.external
                  ? <a className="g-update" href={u.to} target="_blank" rel="noopener noreferrer">{inner}<span className="sr-only"> (opens GitHub in a new tab)</span></a>
                  : <Link className="g-update" to={u.to}>{inner}</Link>}
              </li>
            );
          })}
        </ul>

        <h3 className="g-h3 g-h3--light">Kind words</h3>
        <ul className="g-quotes">
          {QUOTES.map(q => (
            <li key={q.where}>
              <figure>
                <blockquote><p>“{q.text}”</p></blockquote>
                <figcaption>{q.who}, <span>{q.where}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// confirmed real by Vimal; attributed by role, as given
const QUOTES = [
  { text: "Vimal transformed our restaurant's digital presence completely. The new menus and displays look stunning and customer engagement has visibly improved.", who: "Restaurant Owner", where: "Peter's Restaurant" },
  { text: "Vimal's design thinking and digital strategy brought real, measurable results. Our online reach grew significantly and the UX fixes were exactly what we needed.", who: "Marketing Lead", where: "AJ Auto Spa" },
  { text: "A rare UX designer who truly understands enterprise complexity. Vimal delivered a design system our entire team adopted and still uses today.", who: "Product Director", where: "Aspira" },
];

/* ── 6. Journey ──────────────────────────────────────────── */
const STOPS = [
  { year: "2025", date: "Sep 2025 to present", role: "Freelance UX Consultant", place: "Peter's Restaurant & AJ Auto Spa, Ireland", type: "Now",
    note: "Human-centred design for real businesses, from strategy to delivery." },
  { year: "2024", date: "2024 to 2025", role: "Master's in Interaction & Experience Design", place: "University of Limerick, Ireland", type: "Study",
    note: "Deepened craft: theory, accessibility and systems thinking." },
  { year: "2023", date: "2023 to 2024", role: "UX UI Designer", place: "Aspira, India", type: "Work",
    note: "End-to-end product design: research, prototypes and handoff. Mentored junior designers." },
  { year: "2021", date: "2021 to 2022", role: "BI & Tableau Admin", place: "Infosys, India", type: "Work",
    note: "Sole point of contact for the client Fossil on data and analytics. Migrated Tableau Server from on-prem to GCP, which earned an Excellence Award." },
  { year: "2017", date: "2017 to 2021", role: "BSc Computer Science", place: "SRM Institute of Technology, India", type: "Study",
    note: "Built the logic foundation behind every design decision." },
];

function Journey() {
  return (
    <section id="journey" className="g-journey" aria-labelledby="g-journey-title">
      <div className="g-wrap">
        <header className="g-sec-head">
          <h2 id="g-journey-title" className="g-display">The journey</h2>
          <p className="g-sec-sub">From computer science to UX engineering, across India and Ireland.</p>
        </header>
        <ol className="g-stops">
          {STOPS.map(s => (
            <li key={s.role} className="g-stop">
              <span className="g-stop-year">{s.year}</span>
              <div>
                <h3 className="g-stop-role">{s.role}</h3>
                <p className="g-stop-place">{s.place} · {s.date}</p>
              </div>
              <p className="g-stop-note">{s.note}</p>
              <span className={`g-pill${s.type === "Now" ? " g-pill--live" : ""}`}>{s.type}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── 7. Closing CTA ──────────────────────────────────────── */
function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { window.location.href = `mailto:${EMAIL}`; }
  };
  return (
    <section id="contact" className="g-contact" aria-labelledby="g-contact-title">
      <div className="g-orb g-orb--low" aria-hidden />
      <div className="g-wrap g-contact-in">
        <h2 id="g-contact-title" className="g-display g-display--xl">Let's build something useful.</h2>
        <p className="g-lead">Hiring for a UX, UI or UX engineering role? I'd like to hear about it.</p>
        <div className="g-actions">
          <a href={`mailto:${EMAIL}`} className="g-btn g-btn--accent">Get in touch <PiArrowRight aria-hidden /></a>
          <button className="g-btn g-btn--ghost" onClick={copy}>
            {copied ? <><PiCheck aria-hidden /> Copied</> : <><PiCopy aria-hidden /> {EMAIL}</>}
          </button>
          <ResumeLink className="g-btn g-btn--ghost" label="Resume" />
        </div>
        <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
        <ul className="g-socials">
          {SOCIALS.map(s => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} <PiArrowUpRight aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a></li>
          ))}
          <li><a href="https://github.com/Vimal27-20" target="_blank" rel="noopener noreferrer">GitHub <PiArrowUpRight aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a></li>
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="g">
      <Hero />
      <Work />
      <Sectors />
      <Services />
      <Now />
      <Journey />
      <Contact />
    </div>
  );
}
