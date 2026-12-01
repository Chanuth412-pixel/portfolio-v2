import { ArrowDown, ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { Achievements } from "@/components/achievements";
import { Character } from "@/components/character";
import { CopyEmail } from "@/components/contact";
import { HeroWordmark } from "@/components/hero-wordmark";
import { IdCard } from "@/components/id-card";
import { Timeline } from "@/components/journey";
import { Navigation } from "@/components/navigation";
import { Reveal } from "@/components/reveal";
import { Toolkit } from "@/components/toolkit";
import { Contributions, Projects } from "@/components/work";
import { getPortfolioMedia } from "@/content/media";
import { portfolio } from "@/content/portfolio";

const { identity, hero, about, focus, timeline, achievements, contact, technologyGroups } = portfolio;
const certifications = timeline.filter(({ kind }) => kind === "Certification");
const experience = timeline.filter(({ kind }) => kind !== "Certification");

export default function Home() {
  const { character, portrait, resume } = getPortfolioMedia();
  const wordmark = identity.name?.split(" ")[0] ?? identity.mark;

  return (
    <>
      <Navigation mark={identity.mark} name={identity.name} />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <HeroWordmark name={wordmark} />
          {character && <div className="hero-visual"><Character media={character} name={identity.name} /></div>}
          <div className="shell hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow hero-enter">{identity.name ?? identity.role}</p>
              <h1 id="hero-title">
                <span className="hero-title-line">{hero.title}</span>{" "}
                <span className="hero-title-line"><em>{hero.accent}</em>{" "}{hero.suffix}</span>
              </h1>
              {identity.name && <p className="hero-role hero-enter">{identity.role}</p>}
              <p className="hero-description hero-enter">{hero.description}</p>
            </div>
            <div className="hero-actions">
              <a className="button button-primary hero-project-link hero-enter" href="#projects">
                Explore projects <span><ArrowUpRight size={17} aria-hidden="true" /></span>
              </a>
              <div className="hero-secondary">
                <a className="hero-enter" href="#contact">Get in touch</a>
                {resume && <a className="hero-enter" href={resume} download>Résumé <Download size={14} aria-hidden="true" /></a>}
              </div>
              <a className="hero-about hero-enter" href="#about">About me <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title" tabIndex={-1}>
          <div className="shell about-layout">
            <Reveal className="section-intro about-intro">
              <p className="eyebrow section-label">About</p>
              <h2 id="about-title">{about.title}<br /><em>{about.accent}</em></h2>
              <p>{about.description}</p>
              <div className="about-links">
                {resume && <a className="button button-primary" href={resume} download>Résumé <Download size={15} aria-hidden="true" /></a>}
                {contact.links.filter(({ label }) => label === "GitHub" || label === "LinkedIn").map(({ label, url }) => (
                  <a key={url} className="button button-secondary" href={url}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a>
                ))}
              </div>
            </Reveal>
            <IdCard portrait={portrait} identity={identity} focus={focus} />
            {focus.length > 0 && <Reveal className="about-focus" delay={120}>
              <h3 className="eyebrow">Engineering interests</h3>
              <dl>{focus.map(({ id, name, description }) => <div key={id}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
            </Reveal>}
          </div>
        </section>

        {technologyGroups.some(({ technologies }) => technologies.length > 0) && (
          <section className="section toolkit-section" id="toolkit" aria-labelledby="toolkit-title" tabIndex={-1}>
            <div className="shell">
              <Reveal className="section-intro">
                <p className="eyebrow section-label">Skills</p>
                <h2 id="toolkit-title">The <em>periodic table</em> of my stack.</h2>
              </Reveal>
              <Toolkit technologyGroups={technologyGroups} />
            </div>
          </section>
        )}

        <Projects />
        <Contributions />

        {certifications.length > 0 && (
          <section className="section certification-section" id="certifications" aria-labelledby="certifications-title" tabIndex={-1}>
            <div className="shell work-split">
              <Reveal className="section-intro">
                <p className="eyebrow section-label">Certifications</p>
                <h2 id="certifications-title">Always <em>learning.</em></h2>
              </Reveal>
              <ul className="certification-list">
                {certifications.map((entry, index) => {
                  const content = <>
                    <span className="certification-info">
                      <strong>{entry.title}</strong>
                      <span>{entry.organization}</span>
                      {entry.description && <span>{entry.description}</span>}
                    </span>
                    {entry.period && <span className="certification-period">{entry.period}</span>}
                    {entry.evidence && <span className="certification-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>}
                  </>;
                  return <li key={entry.id}>
                    <Reveal delay={index * 90}>
                      {entry.evidence
                        ? <a className="certification-row" href={entry.evidence}>{content}<span className="sr-only">View certificate</span></a>
                        : <div className="certification-row">{content}</div>}
                    </Reveal>
                  </li>;
                })}
              </ul>
            </div>
          </section>
        )}

        {experience.length > 0 && (
          <section className="section journey-section" id="journey" aria-labelledby="journey-title" tabIndex={-1}>
            <div className="shell">
              <Reveal className="section-intro journey-intro">
                <p className="eyebrow section-label">Journey</p>
                <h2 id="journey-title">Experience <em>&amp; education.</em></h2>
              </Reveal>
              <Timeline entries={experience} />
            </div>
          </section>
        )}

        {achievements.length > 0 && <Achievements entries={achievements} />}

        {(contact.email || contact.links.length > 0) && (
          <section className="section contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
            <div className="shell">
              <Reveal className="contact-intro">
                <p className="eyebrow section-label">Contact</p>
                <h2 id="contact-title"><span>Let’s talk</span> <em>engineering.</em></h2>
              </Reveal>
              <Reveal className="contact-body" delay={120}>
                {contact.email && <div className="contact-email">
                  <a className="contact-address" href={`mailto:${contact.email}`}>{contact.email} <ArrowUpRight size={20} aria-hidden="true" /></a>
                  <CopyEmail email={contact.email} />
                </div>}
                {contact.links.length > 0 && <ul className="contact-links">
                  {contact.links.map(({ label, url }) => <li key={url}><a className="text-link" href={url}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
                </ul>}
              </Reveal>
            </div>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <Reveal className="shell footer-inner">
          <span>{identity.name ?? "Engineering Portfolio"}</span>
          <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </Reveal>
      </footer>
    </>
  );
}
