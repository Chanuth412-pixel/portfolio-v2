import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { Character } from "@/components/character";
import { HeroWordmark } from "@/components/hero-wordmark";
import { IdCard } from "@/components/id-card";
import { Experience, Expertise, Featured, Projects } from "@/components/casework";
import { Navigation } from "@/components/navigation";
import { PullCord } from "@/components/pull-cord";
import { Recognition } from "@/components/recognition";
import { Reveal } from "@/components/reveal";
import { Toolkit } from "@/components/toolkit";
import { getPortfolioMedia } from "@/content/media";
import { portfolio } from "@/content/portfolio";

const { identity, hero, about, expertise, stats, featured, availability, focus, timeline, projects, credentials, recognition, contact, technologyGroups } = portfolio;

export default function Home() {
  const { character, portrait } = getPortfolioMedia();
  const wordmark = identity.name.split(" ")[0].toUpperCase();

  return (
    <>
      <Navigation mark={identity.mark} name={identity.name} />
      <PullCord />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <HeroWordmark name={wordmark} />
          {character && <div className="hero-visual"><Character media={character} name={identity.name} /></div>}
          <div className="shell hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow hero-enter">{identity.name}</p>
              <p className="hero-availability hero-enter"><span aria-hidden="true" />{availability}</p>
              <h1 id="hero-title">
                <span className="hero-title-line">{hero.title}</span>{" "}
                <span className="hero-title-line"><em>{hero.accent}</em>{" "}{hero.suffix}</span>
              </h1>
              <p className="hero-role hero-enter">{identity.role}</p>
              <p className="hero-description hero-enter">{hero.description}</p>
            </div>
            <div className="hero-actions">
              {projects.length > 0 && <a className="button button-primary hero-research-link hero-enter" href="#projects">
                View projects <span><ArrowUpRight size={17} aria-hidden="true" /></span>
              </a>}
              <div className="hero-secondary">
                <a className="hero-enter" href="#contact">Get in touch</a>
                {timeline.length > 0 && <a className="hero-enter" href="#journey">Experience</a>}
              </div>
              <a className="hero-about hero-enter" href="#about">About me <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title" tabIndex={-1}>
          <div className="shell about-layout">
            <Reveal className="section-intro about-intro">
              <p className="eyebrow section-label">01 · About</p>
              <h2 id="about-title">{about.title}<br /><em>{about.accent}</em></h2>
              {about.intro.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
              <div className="about-links">
                <a className="button button-primary" href={contact.url}>Email me <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </Reveal>
            <IdCard portrait={portrait} identity={identity} focus={focus} />
            {stats.length > 0 && <Reveal className="about-focus about-stats" delay={120}>
              <h3 className="eyebrow">By the numbers</h3>
              <dl>{stats.map(({ value, label }) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
            </Reveal>}
          </div>
        </section>

        {featured.length > 0 && <Featured items={featured} />}

        {timeline.length > 0 && <Experience entries={timeline} />}

        {credentials.length > 0 && (
          <section className="section certification-section" id="certifications" aria-labelledby="certifications-title" tabIndex={-1}>
            <div className="shell work-split">
              <Reveal className="section-intro">
                <p className="eyebrow section-label">04 · Certifications</p>
                <h2 id="certifications-title">Credentials <em>earned.</em></h2>
                <a
                  className="button button-primary certification-credly"
                  href="https://www.credly.com/users/rahulvadisetty/badges/credly"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View all credentials on Credly <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </Reveal>
              <ul className="certification-list">
                {credentials.map(({ title, certificate }, index) => (
                  <li key={title}>
                    <Reveal className="certification-row" delay={index * 90}>
                      <strong>{title}</strong>
                      {certificate && (
                        <div className="certification-details">
                          <p>{certificate.issuer}</p>
                          {certificate.dates.map((date) => <p key={date}>{date}</p>)}
                          <a
                            className="button button-secondary"
                            href={certificate.url ?? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/certificates/${certificate.pdf}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View certificate for ${title}`}
                          >
                            {certificate.url ? "Verify credential" : "View certificate"} <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {recognition.length > 0 && <Recognition entries={recognition} />}

        {expertise.length > 0 && <Expertise blocks={expertise} />}

        {projects.length > 0 && <Projects projects={projects} />}

        {technologyGroups.some(({ technologies }) => technologies.length > 0) && (
          <section className="section toolkit-section" id="toolkit" aria-labelledby="toolkit-title" tabIndex={-1}>
            <div className="shell">
              <Reveal className="section-intro">
                <p className="eyebrow section-label">08 · Skills</p>
                <h2 id="toolkit-title">The <em>periodic table</em> of my stack.</h2>
                <p className="section-hint">Pick a category to filter, then hover or tap a tile to see the tools behind it.</p>
              </Reveal>
              <Toolkit technologyGroups={technologyGroups} />
            </div>
          </section>
        )}

        <section className="section contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="shell">
            <Reveal className="contact-intro">
              <p className="eyebrow section-label">09 · Contact</p>
              <h2 id="contact-title">Let’s <em>connect.</em></h2>
            </Reveal>
            <Reveal className="contact-body" delay={120}>
              <p className="contact-pitch">Hiring for a Director, Head of AI, Enterprise Architect, AI Security or GRC role? Send me a note and I'll reply within one business day.</p>
              <a className="contact-address" href={contact.url}>{contact.label} <ArrowUpRight size={20} aria-hidden="true" /></a>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <Reveal className="shell footer-inner">
          <span>{identity.name}</span>
          <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </Reveal>
      </footer>
    </>
  );
}
