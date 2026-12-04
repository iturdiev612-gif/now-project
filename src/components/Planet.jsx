import { useEffect, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import BrandGlobe from './BrandGlobe.jsx';

export default function Planet({ assemble = true }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (!assemble) setPaused(false); }, [assemble]);
  const { language } = useStudio();
  const labels = {
    ru: ['Остановить анимацию', 'Продолжить анимацию'],
    en: ['Pause animation', 'Resume animation'],
    ky: ['Анимацияны токтотуу', 'Анимацияны улантуу'],
  }[language];
  return <div className={`planet-stage brand-planet ${paused ? 'is-paused' : ''}`}>
    <div className="brand-aura" aria-hidden="true" />
    <BrandGlobe paused={paused} destination assemble={assemble} />
    <button className="planet-toggle" type="button" aria-label={labels[paused ? 1 : 0]} aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? '▶' : 'Ⅱ'}</button>
  </div>;
}
