import { useCallback, useEffect, useRef, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import { mountSolar } from '../lib/solar.js';
import Earth from './Earth.jsx';

const copy = {
  ru: { enter: 'Войти на сайт', skip: 'Пропустить заставку', orbit: 'Идеи выходят на новую орбиту', view: 'СМОТРЕТЬ', scroll: 'Листайте, чтобы открыть больше', replay: 'Повторить заставку' },
  en: { enter: 'Enter the studio', skip: 'Skip intro', orbit: 'Ideas enter a new orbit', view: 'EXPLORE', scroll: 'Scroll to discover more', replay: 'Replay intro' },
  ky: { enter: 'Сайтка кирүү', skip: 'Киришүүнү өткөрүү', orbit: 'Идеялар жаңы орбитага чыгат', view: 'КӨРҮҮ', scroll: 'Көбүрөөк көрүү үчүн жылдырыңыз', replay: 'Киришүүнү кайталоо' },
};

export function Intro({ onReady }) {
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
    if (!visible) { onReady(true); return; }
    onReady(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    returnFocus.current = document.activeElement;
    skipButton.current?.focus({ preventScroll: true });
    const escape = event => { if (event.key === 'Escape') finish(); };
    document.addEventListener('keydown', escape);
    const timer = setTimeout(finish, matchMedia('(prefers-reduced-motion: reduce)').matches ? 180 : 10800);
    return () => { clearTimeout(timer); document.body.style.overflow = previous; document.removeEventListener('keydown', escape); if (returnFocus.current?.isConnected) returnFocus.current.focus({ preventScroll: true }); };
  }, [visible, finish, onReady]);

  useEffect(() => {
    if (!visible || !scene.current) return;
    setStage(0);
    return mountSolar(scene.current, setStage, matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, [visible]);

  useEffect(() => {
    if (!closing) return;
    onReady(true);
    let animation, raf;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dock = () => {
      const logo = flyingLogo.current;
      const target = document.querySelector('[data-logo-destination]') || document.querySelector('.header .logo');
      if (!logo || !target) return;
      const from = logo.getBoundingClientRect(), to = target.getBoundingClientRect();
      animation = logo.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${to.left-from.left}px,${to.top-from.top}px) scale(${to.width/from.width},${to.height/from.height})`, opacity: target.matches('[data-logo-destination]') ? 1 : 0 },
      ], { duration: reduced ? 0 : 1600, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
    };
    raf = requestAnimationFrame(() => { raf = requestAnimationFrame(dock); });
    const timer = setTimeout(() => {
      try { sessionStorage.setItem('forge-intro-emerald-v1', '1'); } catch { /* Storage is optional. */ }
      setVisible(false); onReady(true);
    }, reduced ? 60 : 1700);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); animation?.cancel(); };
  }, [closing, onReady]);

  useEffect(() => {
    const replay = () => { window.scrollTo({ top: 0, behavior: 'instant' }); setClosing(false); setVisible(true); };
    window.addEventListener('forge:replay', replay);
    return () => window.removeEventListener('forge:replay', replay);
  }, []);

  if (!visible) return null;
  const captions = {
    ru: ['Большие идеи начинаются здесь.', 'Ближе к нашему миру.', 'Ваша идея. Наша орбита.'],
    en: ['Big ideas begin here.', 'Closer to our world.', 'Your idea. Our orbit.'],
    ky: ['Чоң идеялар ушул жерден башталат.', 'Биздин дүйнөгө жакыныраак.', 'Сиздин идеяңыз. Биздин орбита.'],
  }[language];
  return <div className={`studio-intro solar-intro stage-${stage} ${closing ? 'is-leaving' : ''}`} role="dialog" aria-modal="true" aria-label="FORGE KG">
    <div className="intro-veil" />
    <canvas className="solar-canvas" ref={scene} aria-label={language === 'ru' ? 'Солнечная система, полёт к Земле и появление логотипа FORGE KG' : 'Solar system fly-through to Earth and the FORGE KG logo'} role="img" />
    <div className="intro-top"><span>FORGE KG <i>/</i> DIGITAL UNIVERSE</span><button ref={skipButton} onClick={finish} type="button">{text.skip} <span aria-hidden="true">×</span></button></div>
    <div className="flight-logo" ref={flyingLogo} role="img" aria-label="FORGE KG">
      <Earth paused />
      <div className="orbit-wrap" aria-hidden="true" />
      <img className="flight-globe" src="assets/forge-logo-hd.png" width="1456" height="1088" alt="" />
      <img className="flight-name" src="assets/forge-logo-hd.png" width="1456" height="1088" alt="" />
    </div>
    <div className="intro-bottom"><span className="intro-coordinate">{['SOLAR SYSTEM / WIDE ORBIT', 'EARTH / 42°52′ N · 74°36′ E', 'FORGE KG / KYRGYZSTAN'][stage]}</span><p key={stage}>{captions[stage]}</p><div className="intro-progress" aria-hidden="true"><span /></div><span className="intro-signature">DEVELOP · CREATE · SOLVE</span></div>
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
