import React, { useEffect, useState } from 'react';
import englishSite from './data/site.json';
import englishProjects from './data/projects.json';
import japanese from './data/ja.json';
import Navbar from './components/Navbar.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import SocialLinks from './components/SocialLinks.jsx';
import Icon from './components/Icon.jsx';
import { setupMotion } from './motion.js';

// Merge translated fields without duplicating URLs or other shared data.
function localize(base, translation) {
  if (translation === undefined) return base;
  if (Array.isArray(base) && Array.isArray(translation) && base.every(item => item && typeof item === 'object')) {
    return base.map((item, index) => localize(item, translation[index]));
  }
  if (base && translation && typeof base === 'object' && typeof translation === 'object' && !Array.isArray(base)) {
    return { ...base, ...Object.fromEntries(Object.entries(translation).map(([key, value]) => [key, localize(base[key], value)])) };
  }
  return translation;
}
const japaneseSite = localize(englishSite, japanese.site);
const japaneseProjects = englishProjects.map(project => localize(project, japanese.projects[project.id]));

function Section({ site, id, number, children, alternate = false }) {
  const section = site.sections.find(section => section.id === id);
  return <section id={id} className={`page-section ${alternate ? 'section-alt' : ''}`} aria-labelledby={`${id}-title`}>
    <div className="container">
      <div className="section-heading"><span className="section-number" aria-hidden="true">{number} /</span><div><p className="section-japanese" lang="ja">{section.japanese}</p><h2 id={`${id}-title`}>{section.title}</h2></div></div>
      {children}
    </div>
  </section>;
}
function Timeline({ entries }) {
  return <div className="timeline">{entries.map(entry => <article key={entry.role} className="timeline-entry row g-3">
    <div className="col-md-3"><p className="timeline-period mb-1">{entry.period.startsWith('TODO') ? '' : entry.period}</p><p className="muted small mb-0">{entry.location}</p></div>
    <div className="col-md-9"><h3>{entry.role}</h3><p className="organization">{entry.organization}</p><p className="muted mb-0">{entry.description}</p></div>
  </article>)}</div>;
}
export default function App() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('portfolio-language') === 'ja' ? 'ja' : 'en'; } catch { return 'en'; }
  });
  const site = language === 'ja' ? japaneseSite : englishSite;
  const projects = language === 'ja' ? japaneseProjects : englishProjects;
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = site.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', site.meta.description);
    try { localStorage.setItem('portfolio-language', language); } catch {}
  }, [language, site]);
  const [theme, setTheme] = useState(() => {
    try { const saved = localStorage.getItem('portfolio-theme'); if (saved === 'light' || saved === 'dark') return saved; } catch {}
    return site.defaultTheme;
  });
  useEffect(() => {
    document.documentElement.dataset.bsTheme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }, [theme]);
  useEffect(() => setupMotion(), []);
  return <>
    <a className="skip-link" href="#main-content">{site.ui.skip}</a>
    <Navbar site={site} language={language} toggleLanguage={() => setLanguage(value => value === 'en' ? 'ja' : 'en')} theme={theme} toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}/>
    <div className="reading-progress" aria-hidden="true"><span/></div>
    <nav className="journey-rail" aria-label={site.ui.journey}>
      {site.sections.map(section => <a key={section.id} href={`#${section.id}`} className="journey-stop" aria-label={section.label}><span className="journey-label">{section.label}</span><span className="journey-dot" aria-hidden="true"/></a>)}
    </nav>
    <main id="main-content">
      <section id="hero" className="hero" aria-labelledby="hero-title">
        <div className="hero-decoration" aria-hidden="true"><div className="hero-sun"/><div className="hero-waves"/></div>
        <div className="container hero-inner"><div className="row align-items-center gy-4 gx-lg-5">
          <div className="col-lg-8 hero-copy">
            <p className="eyebrow hero-location"><Icon name="pin" size={17}/> {site.location}<span className="location-jp" lang="ja">{site.ui.heroJapanese}</span></p>
            <h1 id="hero-title">{site.name}<span className="hero-dot">.</span></h1>
            <p className="hero-role">{site.role}</p>
            <p className="hero-intro muted">{site.intro}</p>
            <div className="d-flex gap-2 gap-sm-3 flex-wrap mb-4"><a className="btn portfolio-primary" href="#projects">{site.ui.explore} <Icon name="arrow" size={18}/></a><a className="btn portfolio-secondary" href="#contact">{site.ui.contact}</a></div>
            <SocialLinks links={site.links}/>
          </div>
          <div className="col-lg-4"><div className="portrait-stage"><span className="portrait-stamp" lang="ja" aria-hidden="true">{site.ui.portraitStamp}</span><div className="portrait-wrap"><img className="portrait" src={`${import.meta.env.BASE_URL}${site.profileImage}`} alt={site.profileAlt} width="480" height="540"/><div className="portrait-caption"><strong>{site.ui.origin}</strong><span>{site.role}</span></div></div></div></div>
        </div><a href="#about" className="scroll-cue"><span className="scroll-line" aria-hidden="true"/>{site.ui.scroll}</a></div>
      </section>
      <Section site={site} id="about" number="01">
        <div className="row g-4 g-lg-5"><div className="col-lg-8 about-copy">{site.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><aside className="col-lg-4"><div className="facts-card"><p className="eyebrow mb-3">{site.ui.facts}</p><dl className="mb-0">{site.facts.map(fact => <div className="fact" key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl></div></aside></div>
      </Section>
      <Section site={site} id="skills" number="02" alternate>
        <div className="row g-3">{site.skills.map(group => <div className="col-md-6" key={group.category}><article className="skill-card h-100"><h3>{group.category}</h3><ul className="tag-list">{group.items.map(skill => <li className="skill-tag" key={skill}>{skill}</li>)}</ul></article></div>)}</div>
      </Section>
      <Section site={site} id="projects" number="03"><div className="d-grid gap-4">{projects.map(project => <ProjectCard key={project.id} project={project} ui={site.ui}/>)}</div></Section>
      <Section site={site} id="experience" number="04" alternate><Timeline entries={site.experience}/></Section>
      <Section site={site} id="education" number="05"><Timeline entries={site.education}/></Section>
      <Section site={site} id="contact" number="06" alternate><p className="contact-intro muted">{site.contactIntro}</p><SocialLinks links={site.links} detailed/></Section>
    </main>
    <footer className="site-footer"><div className="container d-flex flex-wrap justify-content-between align-items-center gap-2"><span>© {new Date().getFullYear()} {site.name}</span><a href="#hero">{site.ui.backToTop}</a></div></footer>
  </>;
}
