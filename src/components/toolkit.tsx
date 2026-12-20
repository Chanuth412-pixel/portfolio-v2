"use client";

import { useState, type CSSProperties } from "react";
import type { TechnologyGroup } from "@/content/portfolio";
import { Reveal } from "./reveal";

export function Toolkit({ technologyGroups }: { technologyGroups: readonly TechnologyGroup[] }) {
  const groups = technologyGroups.filter(({ technologies }) => technologies.length > 0);
  const elements = groups.flatMap((group) => group.technologies.map((technology) => ({ ...technology, group })));
  const [filter, setFilter] = useState<string | null>(null);
  const [selected, setSelected] = useState(elements[0]?.id);
  const active = elements.find(({ id }) => id === selected) ?? elements[0];
  if (!active) return null;

  return (
    <div className="toolkit-explorer">
      <div className="toolkit-filters" role="group" aria-label="Skill categories">
        <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>All</button>
        {groups.map(({ id, name, tone, technologies }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => {
              setFilter(filter === id ? null : id);
              if (filter !== id && active.group.id !== id) setSelected(technologies[0].id);
            }}
          >
            <span className="filter-swatch" data-tone={tone} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>

      <div className="toolkit-layout">
        <Reveal>
          <div className="periodic-grid" role="group" aria-label="Periodic table of skills">
            {elements.map(({ id, name, symbol, group }, index) => (
              <button
                key={id}
                type="button"
                className="periodic-tile"
                data-tone={group.tone}
                data-dimmed={filter !== null && filter !== group.id}
                aria-label={`${name}, ${group.name}`}
                aria-pressed={active.id === id}
                aria-controls="skill-inspector"
                onMouseEnter={() => setSelected(id)}
                onFocus={() => setSelected(id)}
                onClick={() => setSelected(id)}
                style={{
                  "--delay-desktop": `${(index % 8 + Math.floor(index / 8)) * 35}ms`,
                  "--delay-mobile": `${(index % 4 + Math.floor(index / 4)) * 35}ms`,
                } as CSSProperties}
              >
                <span className="tile-number" aria-hidden="true">{index + 1}</span>
                <strong aria-hidden="true">{symbol}</strong>
                <span className="tile-name">{name}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <aside className="skill-inspector" id="skill-inspector" aria-label="Selected technology" aria-live="polite" aria-atomic="true">
          <div className="skill-detail" key={active.id} style={{ "--brand-color": active.color } as CSSProperties}>
            <div className="skill-emblem" aria-hidden="true">
              <span>{active.symbol}</span>
              {active.hasIcon && <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/skills/${active.id}.svg`}
                alt=""
                width={92}
                height={92}
                onError={({ currentTarget }) => { currentTarget.hidden = true; }}
              />}
            </div>
            <div>
              <p className="eyebrow">{active.group.name}</p>
              <h3>{active.name}</h3>
              <p className="skill-description">{active.description}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
