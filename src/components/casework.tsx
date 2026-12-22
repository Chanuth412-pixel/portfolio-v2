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
          <p className="eyebrow section-label">03 · Experience</p>
          <h2 id="journey-title">Experience <em>&amp; education.</em></h2>
        </Reveal>
        <ol className="exp-list">
          {entries.map(({ id, organization, title, period, clients, highlights, kind }) => (
            <li key={id}>
              <Reveal className="exp-item">
                <div className="exp-meta">
                  <p className="exp-period">{period}</p>
                  <p className="exp-kind">{kind}</p>
                </div>
                <div className="exp-body">
                  <h3>{organization}</h3>
                  <p className="case-role">{title}</p>
                  {clients && clients.length > 0 && <p className="case-meta">Sectors: {clients.join(" · ")}</p>}
                  {highlights && highlights.length > 0 && <ul className="case-points">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const GROUPS: readonly { id: Project["group"]; title: string }[] = [
  { id: "genai", title: "Generative AI & LLMs" },
  { id: "agents", title: "Agentic AI" },
  { id: "nvidia", title: "AI infrastructure, GPUs & data center (NVIDIA)" },
  { id: "ai-security", title: "AI security" },
  { id: "secops", title: "Security operations, endpoint & disaster recovery" },
  { id: "devsecops", title: "DevSecOps, AppSec, WAF & CI/CD" },
  { id: "devops", title: "DevOps, platform engineering & edge" },
  { id: "offensive", title: "Offensive security & AI pentesting" },
  { id: "modernization", title: "Cloud AI modernization & cost" },
  { id: "data", title: "Data migration, ETL & warehouses" },
  { id: "iac", title: "Infrastructure as code & landing zones" },
  { id: "ml", title: "Machine learning & data science" },
  { id: "governance", title: "Data governance" },
  { id: "grc", title: "Governance, risk & compliance" },
  { id: "architecture", title: "Enterprise architecture, identity & zero trust" },
  { id: "leadership", title: "Director & leadership" },
];

function ProjectGroup({ id, title, projects }: { id: string; title: string; projects: readonly Project[] }) {
  if (projects.length === 0) return null;
  return (
    <div className="case-group" id={`projects-${id}`}>
      <h3 className="case-group-title">{title} <span>{projects.length} projects</span></h3>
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
          <p className="eyebrow section-label">07 · Projects</p>
          <h2 id="projects-title">Selected <em>projects.</em></h2>
          <p className="section-hint">{projects.length} projects, grouped by the roles I'm applying for. Jump to a group, then click any bar to open the project.</p>
        </Reveal>
        <nav className="project-jump" aria-label="Project groups">
          {GROUPS.map(({ id, title }) => {
            const count = projects.filter((p) => p.group === id).length;
            return count > 0 ? <a key={id} href={`#projects-${id}`}>{title} <span>{count}</span></a> : null;
          })}
        </nav>
        <Reveal delay={100}>
          {GROUPS.map(({ id, title }) => (
            <ProjectGroup key={id} id={id} title={title} projects={projects.filter((p) => p.group === id)} />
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
          <p className="eyebrow section-label">06 · Expertise</p>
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

type FeaturedItem = { projectId: string; title: string; summary: string; result: string; roles: string };

export function Featured({ items }: { items: readonly FeaturedItem[] }) {
  return (
    <section className="section featured-section" id="featured" aria-labelledby="featured-title" tabIndex={-1}>
      <div className="shell">
        <Reveal className="section-intro">
          <p className="eyebrow section-label">02 · Featured</p>
          <h2 id="featured-title">Six projects <em>worth a look.</em></h2>
          <p className="section-hint">Select a card to open the full project.</p>
        </Reveal>
        <ul className="featured-grid">
          {items.map(({ projectId, title, summary, result, roles }, index) => (
            <li key={projectId}>
              <Reveal delay={(index % 3) * 70}>
                <a className="featured-card" href={`#open-proj-${projectId}`}>
                  <p className="featured-result">{result}</p>
                  <h3>{title}</h3>
                  <p className="featured-summary">{summary}</p>
                  <p className="featured-roles">{roles}</p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
