import { useEffect, useRef, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import { contacts, languages } from '../lib/domain.js';
import { Button } from './UI.jsx';
import { ReplayIntro } from './Experience.jsx';

const destinations = ['services.html', 'services.html#formats', 'services.html#industries', 'team.html', 'work.html', 'contact.html'];
const activeIndex = { services: 0, team: 3, work: 4, contact: 5 };
const languageNames = { ru: 'Русский', ky: 'Кыргызча', en: 'English' };

export function Header({ page }) {
  const { t, language, changeLanguage, previousLanguage } = useStudio();
  const [open, setOpen] = useState(false);
  const languageGroup = useRef(null);

  useEffect(() => {
    function closeOnEscape(event) { if (event.key === 'Escape') setOpen(false); }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  return <>
    <a className="skip" href="#main">{t.skip}</a>
    <header className="header"><div className="wrap nav">
      <a className="logo forge-wordmark" href="index.html" aria-label="FORGE KG — главная"><span className="forge-orbit" aria-hidden="true"/><b>FORGE<span>KG</span></b></a>
      <nav className={`navlinks ${open ? 'open' : ''}`} id="navlinks" aria-label={t.menu}>
        {[4,0,3,5].map(index => <a key={destinations[index]} href={destinations[index]}
          className={activeIndex[page] === index ? 'active' : undefined}
          aria-current={activeIndex[page] === index ? 'page' : undefined}
          onClick={() => setOpen(false)}>{t.nav[index]}</a>)}
      </nav>
      <div className="languages switching" key={language} ref={languageGroup} role="group" aria-label="Language / Язык / Тил"
        style={{ '--lang-index': languages.indexOf(language), '--lang-from': previousLanguage }}>
        {languages.map(code => <button key={code} type="button" data-lang={code}
          aria-label={languageNames[code]} aria-pressed={language === code}
          onClick={() => {
            changeLanguage(code);
            requestAnimationFrame(() => languageGroup.current?.querySelector(`[data-lang="${code}"]`)?.focus({ preventScroll: true }));
          }}>{code.toUpperCase()}</button>)}
      </div>
      <Button href="contact.html" primary>{t.quote}</Button>
      <button className="menu-btn" type="button" aria-label={t.menu} aria-expanded={open}
        aria-controls="navlinks" onClick={() => setOpen(value => !value)}>{open ? '×' : '☰'}</button>
    </div></header>
  </>;
}

export function Footer() {
  const { t } = useStudio();
  return <footer className="footer"><div className="wrap">
    <div className="footer-top">
      <div><a className="logo forge-wordmark" href="index.html"><b>FORGE<span>KG</span></b></a><img className="footer-brand-image" src="assets/forge-logo.webp" width="220" height="165" loading="lazy" alt="FORGE KG · Global Tech Community"/><p>{t.footerDesc}</p></div>
      <div className="footer-links">
        <a href="services.html">{t.nav[0]}</a><a href="work.html">{t.nav[4]}</a><a href="team.html">{t.nav[3]}</a>
        <a href={contacts.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
        <a href={contacts.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
    <div className="footer-wordmark" aria-hidden="true">FORGE<span>KG</span><svg className="footer-laptop" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" focusable="false"><rect x="10" y="4" width="44" height="31" rx="3" /><path d="M10 35 3 41v3h58v-3l-7-6M3 41h58M26 41h12M26 15l-5 5 5 5m12-10 5 5-5 5m-4-12-4 14" /></svg></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} FORGE KG · {t.footerLine}</span><ReplayIntro /><span>{t.local}</span></div>
  </div></footer>;
}
