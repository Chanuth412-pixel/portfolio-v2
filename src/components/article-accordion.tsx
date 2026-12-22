"use client";

import { Plus } from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

type Panel = { id: string; name: string; context: string; body: ReactNode };

export function ArticleAccordion({ panels }: { panels: readonly Panel[] }) {
  const [active, setActive] = useState(panels[0]?.id);

  useEffect(() => {
    function openFromHash() {
      const target = panels.find(({ id }) => window.location.hash === `#open-${id}`);
      if (!target) return;
      setActive(target.id);
      requestAnimationFrame(() => document.getElementById(`article-toggle-${target.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [panels]);

  return (
    <div className="project-list" style={{ "--closed-panels": panels.length - 1 } as CSSProperties}>
      {panels.map(({ id, name, context, body }, index) => {
        const open = active === id;
        return (
          <article className="project" data-open={open} key={id}>
            <h3>
              <button
                className="project-toggle"
                type="button"
                id={`article-toggle-${id}`}
                aria-controls={`article-${id}`}
                aria-expanded={open}
                aria-disabled={open || undefined}
                onClick={() => setActive(id)}
              >
                <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="project-heading">
                  <span className="project-context">{context}</span>
                  <span className="project-name">{name}</span>
                </span>
                <span className="project-expand" aria-hidden="true"><Plus size={17} /></span>
              </button>
            </h3>
            <div className="project-panel" id={`article-${id}`} role="region" aria-labelledby={`article-toggle-${id}`} hidden={!open}>
              {body}
            </div>
          </article>
        );
      })}
    </div>
  );
}
