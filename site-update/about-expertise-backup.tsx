"use client";

import { useState } from "react";
import type { ExpertiseCategory } from "@/content/portfolio";

export function AboutExpertise({ categories }: { categories: readonly ExpertiseCategory[] }) {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set());
  const allExpanded = expanded.size === categories.length;

  function toggle(title: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  }

  return (
    <section className="about-expertise" aria-labelledby="about-expertise-title">
      <div className="about-expertise-header">
        <h3 id="about-expertise-title">Professional expertise</h3>
        <button
          className="button button-secondary"
          type="button"
          onClick={() => setExpanded(allExpanded ? new Set() : new Set(categories.map(({ title }) => title)))}
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>
      {categories.map(({ title, blocks }, index) => {
        const open = expanded.has(title);
        const panelId = `about-expertise-panel-${index + 1}`;

        return (
          <div className="about-expertise-row" key={title}>
            <h4>
              <button
                className="about-expertise-toggle"
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(title)}
              >
                <span className="about-expertise-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{title}</span>
                <span className="about-expertise-icon" aria-hidden="true" />
              </button>
            </h4>
            <div className="about-expertise-panel" id={panelId} data-open={open} inert={!open}>
              <div className="about-expertise-overflow">
                <div className="about-expertise-copy">
                  {blocks.map((block, blockIndex) => block.type === "paragraph" ? (
                    <p key={blockIndex}>{block.text}</p>
                  ) : (
                    <ul key={blockIndex}>
                      {block.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
