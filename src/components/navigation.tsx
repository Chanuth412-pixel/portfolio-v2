"use client";

import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const links = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "journey", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "certifications", label: "Certifications" },
  { id: "recognition", label: "Recognition" },
  { id: "contact", label: "Contact" },
];

export function Navigation({ mark, name }: { mark: string; name: string | null }) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [visibleLinks, setVisibleLinks] = useState<readonly (typeof links)[number][]>(links);

  useEffect(() => {
    setVisibleLinks(links.filter(({ id }) => document.getElementById(id)));
    const sections = ["home", ...links.map(({ id }) => id)].flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;
    function update() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      const marker = Math.min(window.innerHeight * 0.3, 240);
      const visible = sections.findLast((section) => section.getBoundingClientRect().top <= marker);
      setActive((ratio >= 0.995 ? sections.at(-1) : visible)?.id ?? "home");
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
    observer?.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 800px)");
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggle.current?.focus();
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }
    function closeDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }
    window.addEventListener("keydown", dismiss);
    window.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", closeDesktop);
    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", closeDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={header} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
    }}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="shell header-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label={`${name ?? "Engineering Portfolio"} home`}>
          <span className="brand-mark" aria-hidden="true">{mark}</span>
          <span className="brand-name">{name ?? "Engineering Portfolio"}</span>
        </a>
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
          <span className="sr-only">{menuOpen ? "Close navigation" : "Open navigation"}</span>
        </button>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation" data-open={menuOpen}>
          {visibleLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => {
              if (menuOpen) document.getElementById(id)?.focus({ preventScroll: true });
              setMenuOpen(false);
            }}>
              {active === id && <motion.span
                layoutId="navigation-indicator"
                className="nav-indicator"
                aria-hidden="true"
                transition={reducedMotion ? { duration: 0 } : { type: "tween", duration: 0.32, ease: [0.22, 0.72, 0.22, 1] }}
              />}
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
