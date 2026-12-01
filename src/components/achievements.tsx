"use client";

import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./reveal";

export function Achievements({ entries }: { entries: readonly { name: string; result: string }[] }) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);
  const distance = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * distance.get());

  useEffect(() => {
    if (!section.current || !viewport.current || !track.current) return;
    const container = section.current;
    const clip = viewport.current;
    const cards = track.current;
    const desktop = matchMedia("(min-width: 1000px) and (prefers-reduced-motion: no-preference)");

    function measure() {
      const overflow = Math.max(0, cards.scrollWidth - clip.clientWidth);
      const shouldPin = desktop.matches && overflow > 0;
      distance.set(shouldPin ? overflow : 0);
      container.style.setProperty("--gallery-distance", `${shouldPin ? overflow : 0}px`);
      setPinned(shouldPin);
    }

    measure();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    observer?.observe(clip);
    observer?.observe(cards);
    desktop.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      desktop.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  return (
    <section
      className="section achievements-section"
      id="achievements"
      ref={section}
      data-pinned={pinned}
      aria-labelledby="achievements-title"
      tabIndex={-1}
    >
      <div className="achievement-sticky">
        <Reveal className="shell section-intro">
          <p className="eyebrow section-label">Achievements</p>
          <h2 id="achievements-title">Proud <em>moments.</em></h2>
        </Reveal>
        <div className="achievement-viewport" ref={viewport} tabIndex={pinned ? undefined : 0} role="region" aria-label="Competition results">
          <motion.ul className="achievement-track" ref={track} style={{ x }}>
            {entries.map(({ name, result }, index) => {
              const divider = result.indexOf(" · ");
              const placing = divider < 0 ? result : result.slice(divider + 3);
              return (
                <li className="achievement-card" key={name}>
                  <span className="achievement-icon" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="achievement-result">{placing}</p>
                    <h3>{name}</h3>
                    {divider >= 0 && <p className="achievement-role">{result.slice(0, divider)}</p>}
                  </div>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
