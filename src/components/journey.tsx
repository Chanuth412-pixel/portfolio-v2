"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import type { TimelineEntry } from "@/content/portfolio";
import { Reveal } from "./reveal";

export function Timeline({ entries }: { entries: readonly TimelineEntry[] }) {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 70%"] });

  return (
    <div className="timeline-track" ref={list}>
      <motion.span className="timeline-progress" aria-hidden="true" style={{ scaleY: scrollYProgress }} />
      <ol className="timeline">
        {entries.map((entry) => (
          <li key={entry.id}>
            <span className="timeline-marker" aria-hidden="true" />
            <Reveal className="timeline-meta">
              <p>{entry.kind}</p>
              {entry.period && <span>{entry.period}</span>}
            </Reveal>
            <Reveal className="timeline-card" delay={80}>
              <h3>{entry.title}</h3>
              <p className="timeline-organization">{entry.organization}</p>
              {entry.description && <p>{entry.description}</p>}
              {entry.evidence && <a className="text-link" href={entry.evidence}>View credential<span className="sr-only"> for {entry.title}</span></a>}
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
