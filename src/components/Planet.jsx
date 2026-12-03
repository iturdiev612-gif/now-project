import { useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import Earth from './Earth.jsx';

export default function Planet() {
  const [paused, setPaused] = useState(false);
  const { language } = useStudio();
  const labels = {
    ru: ['Остановить анимацию', 'Продолжить анимацию'],
    en: ['Pause animation', 'Resume animation'],
    ky: ['Анимацияны токтотуу', 'Анимацияны улантуу'],
  }[language];
  return <div className={`planet-stage brand-planet ${paused ? 'is-paused' : ''}`}>
    <div className="brand-aura" aria-hidden="true" />
    <div className="brand-orbit orbit-one" aria-hidden="true" />
    <div className="brand-orbit orbit-two" aria-hidden="true" />
    <Earth paused={paused} />
    <img className="brand-asset" data-logo-destination src="assets/forge-logo-hd.png" width="1456" height="1088" alt="FORGE KG — Global Tech Community" fetchPriority="high" />
    <img className="brand-lettering" src="assets/forge-logo-hd.png" width="1456" height="1088" alt="" aria-hidden="true" />
    <button className="planet-toggle" type="button" aria-label={labels[paused ? 1 : 0]} aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? '▶' : 'Ⅱ'}</button>
  </div>;
}
