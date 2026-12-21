import type { Expertise as ExpertiseBlock, Project, TimelineEntry } from "@/content/portfolio";
import { ArticleAccordion } from "./article-accordion";
import { Reveal } from "./reveal";

function Tags({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div className="case-tags">
      <p className="eyebrow">{label}</p>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

export function Experience({ entries }: { entries: readonly TimelineEntry[] }) {
  return (
    <section className="section" id="journey" aria-labelledby="journey-title" tabIndex={-1}>
      <div className="shell">
        <Reveal className="section-intro">
          <p className="eyebrow section-label">Experience</p>
          <h2 id="journey-title">Experience <em>&amp; education.</em></h2>
        </Reveal>
        <Reveal delay={100}>
          <ArticleAccordion panels={entries.map(({ id, organization, title, period, clients, highlights, kind }) => ({
            id: `exp-${id}`,
            name: organization,
            context: `${kind} · ${period}`,
            body: (
              <div className="case-body">
                <p className="case-role">{title}</p>
                {clients && clients.length > 0 && <p className="case-meta">Clients: {clients.join(" · ")}</p>}
                {highlights && highlights.length > 0 && <ul className="case-points">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
              </div>
            ),
          }))} />
        </Reveal>
      </div>
    </section>
  );
}

const GROUPS: readonly { id: Project["group"]; title: string }[] = [
  { id: "ai-security", title: "AI security" },
  { id: "offensive", title: "Offensive security & AI pentesting" },
  { id: "agents", title: "Agentic AI & Head of AI" },
  { id: "modernization", title: "Cloud AI modernization & cost" },
  { id: "data", title: "Data migration, ETL & warehouses" },
  { id: "iac", title: "Infrastructure as code & landing zones" },
  { id: "ml", title: "Machine learning & data science" },
  { id: "governance", title: "Data governance" },
  { id: "grc", title: "Governance, risk & compliance" },
  { id: "architecture", title: "Enterprise architecture, identity & zero trust" },
  { id: "leadership", title: "Director & leadership" },
];

function ProjectGroup({ title, projects }: { title: string; projects: readonly Project[] }) {
  if (projects.length === 0) return null;
  return (
    <div className="case-group">
      <h3 className="case-group-title">{title}</h3>
      <ArticleAccordion panels={projects.map(({ id, title: name, context, summary, highlights, impact, stack, roles }) => ({
        id: `proj-${id}`,
        name,
        context,
        body: (
          <div className="case-body">
            <p className="case-summary">{summary}</p>
            <ul className="case-points">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <p className="case-impact"><strong>Impact</strong> {impact}</p>
            <div className="case-tag-row">
              <Tags label="Technologies" items={stack} />
              <Tags label="Relevant to" items={roles} />
            </div>
          </div>
        ),
      }))} />
    </div>
  );
}

export function Projects({ projects }: { projects: readonly Project[] }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="shell">
        <Reveal className="section-intro">
          <p className="eyebrow section-label">Projects</p>
          <h2 id="projects-title">Selected <em>projects.</em></h2>
        </Reveal>
        <Reveal delay={100}>
          {GROUPS.map(({ id, title }) => (
            <ProjectGroup key={id} title={title} projects={projects.filter((p) => p.group === id)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Expertise({ blocks }: { blocks: readonly ExpertiseBlock[] }) {
  return (
    <section className="section" id="expertise" aria-labelledby="expertise-title" tabIndex={-1}>
      <div className="shell">
        <Reveal className="section-intro">
          <p className="eyebrow section-label">Expertise</p>
          <h2 id="expertise-title">What I <em>work on.</em></h2>
        </Reveal>
        <div className="expertise-grid">
          {blocks.map(({ id, title, text, items, after }, index) => (
            <Reveal key={id} className="expertise-block" delay={(index % 2) * 80}>
              <h3>{title}</h3>
              <p>{text}</p>
              {items && items.length > 0 && <ul className="case-points">{items.map((item) => <li key={item}>{item}</li>)}</ul>}
              {after && <p className="expertise-after">{after}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
