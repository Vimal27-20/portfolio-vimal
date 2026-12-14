import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiList, PiX } from "react-icons/pi";
import { scrollIfSamePage } from "../scrollmanager";
import ResumeLink from "../resume";

export const NAV = [
  { label: "Work",     to: "/#work" },
  { label: "What I do", to: "/#services" },
  { label: "Right now", to: "/#right-now" },
  { label: "Journey",  to: "/#journey" },
];

/** A plain top bar: logo left, sections in the middle, contact on the right.
    It sits clear over the hero and turns into a blurred black bar once you scroll. */
export default function Nav() {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);

  const close = () => menu.current?.close();
  useEffect(close, [pathname]);

  const go = (to: string) => { close(); scrollIfSamePage(to, pathname); };

  return (
    <>
      <header className={`g-nav${solid ? " is-solid" : ""}`}>
        <div className="g-nav-in">
          <Link to="/" className="g-brand" aria-label="Vimal Kumar, home"
                onClick={() => pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img src={`${import.meta.env.BASE_URL}img/LOGO-VK.png`} alt="" width="28" height="28" />
            <span>Vimal Kumar</span>
          </Link>

          <nav aria-label="Main" className="g-nav-links">
            <ul>
              {NAV.map(l => (
                <li key={l.label}><Link to={l.to} onClick={() => go(l.to)}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="g-nav-end">
            <ResumeLink className="g-nav-resume" />
            <Link to="/#contact" className="g-btn g-btn--accent g-btn--sm" onClick={() => go("/#contact")}>Contact</Link>
            <button className="g-menu-btn" onClick={() => menu.current?.showModal()} aria-label="Open menu" aria-haspopup="dialog">
              <PiList size={22} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="g-menu" aria-label="Menu" onClick={e => e.target === e.currentTarget && close()}>
        <div className="g-menu-in">
          <button className="g-menu-btn g-menu-close" onClick={close} aria-label="Close menu"><PiX size={24} aria-hidden /></button>
          <ul>
            {[...NAV, { label: "Contact", to: "/#contact" }].map(l => (
              <li key={l.label}><Link to={l.to} onClick={() => go(l.to)}>{l.label}</Link></li>
            ))}
            <li><ResumeLink icon={false} /></li>
          </ul>
        </div>
      </dialog>
    </>
  );
}
