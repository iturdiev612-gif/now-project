import { useCallback, useEffect, useRef, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import { mountSolar } from '../lib/solar.js';
import BrandGlobe from './BrandGlobe.jsx';

const copy = {
  ru: { enter: 'Войти на сайт', skip: 'Пропустить заставку', skipShort: 'Пропустить', orbit: 'Идеи выходят на новую орбиту', view: 'СМОТРЕТЬ', scroll: 'Листайте, чтобы открыть больше', replay: 'Повторить заставку' },
  en: { enter: 'Enter the studio', skip: 'Skip intro', skipShort: 'Skip intro', orbit: 'Ideas enter a new orbit', view: 'EXPLORE', scroll: 'Scroll to discover more', replay: 'Replay intro' },
  ky: { enter: 'Сайтка кирүү', skip: 'Киришүүнү өткөрүү', skipShort: 'Өткөрүү', orbit: 'Идеялар жаңы орбитага чыгат', view: 'КӨРҮҮ', scroll: 'Көбүрөөк көрүү үчүн жылдырыңыз', replay: 'Киришүүнү кайталоо' },
};

export function Intro({ onReady, onAssembly }) {
  const { language } = useStudio();
  const text = copy[language];
  const scene = useRef(null);
  const flyingLogo = useRef(null);
  const [stage, setStage] = useState(0);
  const [closing, setClosing] = useState(false);
  const skipButton = useRef(null);
  const returnFocus = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (new URLSearchParams(location.search).has('intro')) return true;
    try { return !sessionStorage.getItem('forge-intro-emerald-v1'); } catch { return true; }
  });
  const finish = useCallback(() => setClosing(true), []);

  useEffect(() => {
    if (!visible) { onReady(true); onAssembly(true); return; }
    onReady(false);
    onAssembly(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    returnFocus.current = document.activeElement;
    skipButton.current?.focus({ preventScroll: true });
    const escape = event => { if (event.key === 'Escape') finish(); };
    document.addEventListener('keydown', escape);
    // Fallback only: the normal exit follows the Earth arrival below.
    const timer = setTimeout(finish, matchMedia('(prefers-reduced-motion: reduce)').matches ? 180 : 9000);
    return () => { clearTimeout(timer); document.body.style.overflow = previous; document.removeEventListener('keydown', escape); if (returnFocus.current?.isConnected) returnFocus.current.focus({ preventScroll: true }); };
  }, [visible, finish, onReady, onAssembly]);

  const handleStage = useCallback(next => {
    setStage(next);
    // Both copies assemble on the same frame, so docking never restarts the logo.
    if (next === 2) onAssembly(true);
  }, [onAssembly]);

  useEffect(() => {
    if (!visible || !scene.current) return;
    setStage(0);
    return mountSolar(scene.current, handleStage, matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, [visible, handleStage]);

  useEffect(() => {
    if (!visible || stage !== 2 || closing) return;
    // The letters are already flying in; continue into the page without a hold.
    const timer = setTimeout(finish, 1100);
    return () => clearTimeout(timer);
  }, [visible, stage, closing, finish]);

  useEffect(() => {
    if (!closing) return;
    // Keep the flying globe alive until it reaches the real destination.
    // Hide that destination during the flight so the Earth never duplicates.
    const target = document.querySelector('[data-logo-destination]') || document.querySelector('.header .logo');
    target?.classList.add('logo-docking-target');
    onReady(true);
    onAssembly(true);
    let animation, raf, disposed = false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const complete = () => {
      if (disposed) return;
      try { sessionStorage.setItem('forge-intro-emerald-v1', '1'); } catch { /* Storage is optional. */ }
      target?.classList.remove('logo-docking-target');
      setVisible(false);
      onReady(true);
    };
    const dock = () => {
      const logo = flyingLogo.current;
      if (!logo || !target) { complete(); return; }
      // On a narrow screen the destination can sit below the first viewport.
      // Bring it into view before the veil lifts, rather than flying off-screen.
      if (target.matches('[data-logo-destination]') && target.getBoundingClientRect().bottom > innerHeight - 72) {
        target.scrollIntoView({ block: 'center', behavior: 'instant' });
      }
      const from = logo.getBoundingClientRect(), to = target.getBoundingClientRect();
      animation = logo.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${to.left-from.left}px,${to.top-from.top}px) scale(${to.width/from.width},${to.height/from.height})`, opacity: 1 },
      ], { duration: reduced ? 0 : 1000, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      animation.finished.then(() => { if (!disposed) raf = requestAnimationFrame(complete); }).catch(() => { if (!disposed) complete(); });
    };
    raf = requestAnimationFrame(() => { raf = requestAnimationFrame(dock); });
    return () => { disposed = true; cancelAnimationFrame(raf); animation?.cancel(); target?.classList.remove('logo-docking-target'); };
  }, [closing, onReady, onAssembly]);

  useEffect(() => {
    const replay = () => { window.scrollTo({ top: 0, behavior: 'instant' }); setStage(0); setClosing(false); setVisible(true); };
    window.addEventListener('forge:replay', replay);
    return () => window.removeEventListener('forge:replay', replay);
  }, []);

  if (!visible) return null;
  const welcome = {
    ru: 'Добро пожаловать на нашу экосистему разработки.',
    en: 'Welcome to our development ecosystem.',
    ky: 'Биздин иштеп чыгуу экосистемабызга кош келиңиз.',
  }[language];
  return <div className={`studio-intro solar-intro stage-${stage} ${closing ? 'is-leaving' : ''}`} role="dialog" aria-modal="true" aria-label="FORGE KG">
    <div className="intro-veil" />
    <canvas className="solar-canvas" ref={scene} aria-label={language === 'ru' ? 'Солнечная система, полёт к Земле и появление логотипа FORGE KG' : 'Solar system fly-through to Earth and the FORGE KG logo'} role="img" />
    <div className="intro-top"><button className="intro-skip" ref={skipButton} onClick={finish} type="button" aria-label={text.skip}><span className="intro-skip-full">{text.skip}</span><span className="intro-skip-short">{text.skipShort}</span></button></div>
    <div className="flight-logo" ref={flyingLogo} role="img" aria-label="FORGE KG">
      <BrandGlobe paused animated assemble={stage === 2 || closing} />
    </div>
    <div className="intro-bottom"><p className="intro-welcome">{welcome}</p></div>
  </div>;
}

export function ReplayIntro() {
  const { language } = useStudio();
  return <button className="replay-intro" type="button" onClick={() => window.dispatchEvent(new Event('forge:replay'))}>{copy[language].replay} <span aria-hidden="true">◎</span></button>;
}

export function ScrollCue() {
  const { language } = useStudio();
  return <a className="scroll-cue" href="#projects"><span className="scroll-line" aria-hidden="true"/>{copy[language].scroll}</a>;
}

export function RevealMotion() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); }
    }), { threshold: .06 });
    document.querySelectorAll('.section-top,.portfolio-card,.card,.format-card,.person-card,.cta-band').forEach(node => {
      node.classList.add('motion-reveal'); observer.observe(node);
    });
    return () => { observer.disconnect(); document.querySelectorAll('.motion-reveal').forEach(node => node.classList.remove('motion-reveal')); };
  }, []);
  return null;
}
