import React, { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

export default function Navbar({ site, theme, toggleTheme, language, toggleLanguage }) {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // The active section is the last one to pass the upper part of the viewport.
    function updateActive() {
      const line = Math.min(window.innerHeight * 0.35, 220);
      let current = site.sections[0].id;
      for (const section of site.sections) {
        if (document.getElementById(section.id)?.getBoundingClientRect().top <= line) current = section.id;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = site.sections.at(-1).id;
      setActive(current);
    }
    // Observe layout changes, plus scroll for reliable highlighting of tall sections.
    const observer = new IntersectionObserver(updateActive);
    site.sections.forEach(({ id }) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    updateActive();
    return () => { observer.disconnect(); window.removeEventListener('scroll', updateActive); window.removeEventListener('resize', updateActive); };
  }, [site.sections]);
  return <header className="site-header sticky-top">
    <nav className="container navbar navbar-expand-lg" aria-label={site.ui.nav || "Main navigation"} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }}>
      <a className="navbar-brand d-flex align-items-center gap-2" href="#hero" onClick={() => setOpen(false)}><span className="brand-mark">{site.initials}</span><span>{site.name}</span></a>
      <div className="d-flex gap-2 order-lg-3 ms-lg-3">
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label={theme === 'light' ? (site.ui.dark || 'Switch to dark mode') : (site.ui.light || 'Switch to light mode')}><Icon name={theme === 'light' ? 'moon' : 'sun'}/></button>
        <button className="icon-button language-button" type="button" onClick={toggleLanguage} aria-label={language === 'en' ? 'Switch to Japanese' : '英語に切り替え'} lang={language === 'en' ? 'ja' : 'en'}>{language === 'en' ? '日本語' : 'EN'}</button>
        <button className="icon-button d-lg-none" type="button" aria-label={site.ui.menu || "Toggle navigation"} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
      </div>
      <div id="nav-links" className={`collapse navbar-collapse order-lg-2 ${open ? 'show' : ''}`}>
        <ul className="navbar-nav ms-auto gap-lg-1">{site.sections.map(({ id, label }) => <li className="nav-item" key={id}><a href={`#${id}`} className={`nav-link ${active === id ? 'active' : ''}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a></li>)}</ul>
      </div>
    </nav>
  </header>;
}
