import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/content/portfolio";
import { ArticleAccordion } from "./article-accordion";
import { Reveal } from "./reveal";

export function Research({ articles }: { articles: readonly Article[] }) {
  return (
    <section className="section" id="research" aria-labelledby="research-title" tabIndex={-1}>
      <div className="shell">
        <Reveal className="section-intro">
          <p className="eyebrow section-label">Articles</p>
          <h2 id="research-title">Project  <em>&amp; Experience</em></h2>
        </Reveal>
        <Reveal delay={100}>
          <ArticleAccordion panels={articles.map(({ id, title, topic, url }) => ({
            id,
            name: title,
            context: topic,
            body: (
              <div className="project-links">
                <a className="button button-secondary" href={url}>
                  Read article<span className="sr-only"> {title}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            ),
          }))} />
        </Reveal>
      </div>
    </section>
  );
}
