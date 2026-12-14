import { Link, useLocation } from "react-router-dom";
import { scrollIfSamePage } from "../scrollmanager";
import { EMAIL, SOCIALS } from "../links";
import ResumeLink from "../resume";
import { NAV } from "./nav";

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="g-foot">
      <div className="g-wrap g-foot-top">
        <Link to="/" className="g-brand g-brand--lg" aria-label="Vimal Kumar, home">
          <img src={`${import.meta.env.BASE_URL}img/LOGO-VK.png`} alt="" width="40" height="40" />
          <span>Vimal Kumar</span>
        </Link>
        <nav aria-label="Footer">
          <ul className="g-foot-links">
            {NAV.map(l => <li key={l.label}><Link to={l.to} onClick={() => scrollIfSamePage(l.to, pathname)}>{l.label}</Link></li>)}
            <li><ResumeLink icon={false} /></li>
          </ul>
        </nav>
        <ul className="g-foot-links">
          <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          {SOCIALS.map(s => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></li>)}
          <li><a href="https://github.com/Vimal27-20" target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
        </ul>
      </div>
      <div className="g-wrap g-foot-bottom">
        <span>© 2026 Vimal Kumar. Designed and built by me.</span>
        <span>Set in Geist by Vercel · React, Vite</span>
        <a href="#main" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}
