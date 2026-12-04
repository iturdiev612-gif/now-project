import Planet from './Planet.jsx';
import { useStudio } from '../StudioContext.jsx';
import { Button, Eyebrow, RichText } from './UI.jsx';
import { ScrollCue } from './Experience.jsx';
export default function Hero({ logoReady }){
 const {t,language}=useStudio();
 const caption={ru:'Разрабатываем. Создаём. Решаем.',en:'Develop. Create. Solve.',ky:'Иштеп чыгабыз. Түзөбүз. Чечебиз.'};
 return <section className="hero forge-hero"><div className="wrap">
  <div className="hero-top"><Eyebrow>{t.studio}</Eyebrow><div className="availability"><i/>{t.available}</div></div>
  <div className="forge-hero-grid"><div className="hero-copy"><h1><RichText text={t.hero}/></h1><p>{t.heroDesc}</p><div className="actions"><Button href="contact.html" primary>{t.start}</Button><Button href="#projects">{t.explore}</Button></div><div className="micro"><b>{t.micro[0]}</b><span>·</span><span>{t.micro[1]}</span></div></div>
  <figure className="forge-brand-art"><div className="hud-label hud-label-top" aria-hidden="true"><span>GLOBAL TECH COMMUNITY</span><span>42°52′ N · 74°36′ E</span></div><Planet assemble={logoReady}/><figcaption><span>FORGE KG / DIGITAL STUDIO</span><span>{caption[language]}</span></figcaption><div className="hud-axis" aria-hidden="true">DESIGN + CODE + MOTION</div></figure></div>
  <div className="stat-strip">{t.stats.map(([value,label])=><div className="stat" key={label}><strong>{value}</strong><p>{label}</p></div>)}</div>
  <ScrollCue />
 </div><div className="studio-marquee" aria-hidden="true"><div>{[0,1].map(i=><span key={i}>DEVELOP <i>✳</i> CREATE <i>✳</i> SOLVE <i>✳</i> FORGE KG <i>✳</i> </span>)}</div></div></section>;
}
