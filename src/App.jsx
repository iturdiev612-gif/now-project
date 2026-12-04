import { useEffect, useRef, useState } from 'react';
import { StudioProvider, useStudio } from './StudioContext.jsx';
import { Header, Footer } from './components/Layout.jsx';
import Hero from './components/Hero.jsx';
import Portfolio from './components/Portfolio.jsx';
import Calculator from './components/Calculator.jsx';
import MessengerDock from './components/MessengerDock.jsx';
import { CallToAction, FAQ, Formats, Niches, Process, Team } from './components/Sections.jsx';
import { PageHead } from './components/UI.jsx';
import Contact from './pages/Contact.jsx';
import { Intro, RevealMotion } from './components/Experience.jsx';
import SpaceBackdrop from './components/SpaceBackdrop.jsx';

const route = location.pathname.split('/').pop()?.replace('.html', '') || 'index';
const page = ['index', 'services', 'work', 'team', 'contact'].includes(route) ? route : 'index';

function PageContent({ logoReady }) {
  const { t } = useStudio();
  switch (page) {
    case 'services': return <>
      <PageHead title={t.servicesPage} description={t.servicesDesc} label={t.nav[0]} />
      <Formats /><Niches /><Calculator /><Process /><FAQ /><CallToAction />
    </>;
    case 'work': return <>
      <PageHead title={t.workPage} description={t.workIntro} label={t.nav[4]} />
      <Portfolio all /><CallToAction />
    </>;
    case 'team': return <>
      <PageHead title={t.teamPage} description={t.teamPageDesc} label={t.nav[3]} />
      <Team /><CallToAction />
    </>;
    case 'contact': return <Contact />;
    default: return <><Hero logoReady={logoReady} /><Portfolio /><Niches /><Team compact /><Process /><FAQ /><CallToAction /></>;
  }
}

function StudioApp() {
  const { t, language } = useStudio();
  const main = useRef(null);
  const firstRender = useRef(true);
  const [ready, setReady] = useState(false);
  const [logoReady, setLogoReady] = useState(false);

  useEffect(() => {
    const titles = { services: 0, work: 4, team: 3, contact: 5 };
    document.title = page === 'index' ? t.title : `FORGE KG — ${t.nav[titles[page]]}`;
    document.querySelector('meta[name="description"]').content = t.description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = t.description;
  }, [t]);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = main.current.animate(
      [{ opacity: 0.4, filter: 'blur(3px)', transform: 'translateY(5px)' }, { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' }],
      { duration: 350, easing: 'ease-out' },
    );
    return () => animation.cancel();
  }, [language]);

  useEffect(() => {
    if (!location.hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, []);

  return <><SpaceBackdrop /><Intro onReady={setReady} onAssembly={setLogoReady} /><div className={`studio-shell ${ready ? 'is-ready' : ''}`} inert={!ready ? true : undefined}><Header page={page} /><main id="main" ref={main}><PageContent logoReady={logoReady} /></main><Footer /><MessengerDock /><RevealMotion /></div></>;
}

export default function App() {
  return <StudioProvider><svg width="0" height="0" aria-hidden="true" className="brand-filters"><defs><filter id="forge-ink-key" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1 1 1 0 -0.08" /></filter></defs></svg><StudioApp /></StudioProvider>;
}
