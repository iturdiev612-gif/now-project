import { useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import { projects } from '../projects.js';
import { SectionHeading } from './UI.jsx';
import CoverImage from './CoverImage.jsx';
const copy={ru:{filters:['Все проекты','Магазины и бренды','Туризм и отдых','Бизнес и услуги'],count:'Показано проектов',newTab:'откроется в новой вкладке',like:'Хочу похожий сайт',note:'Проекты команды. Сайты открываются в новой вкладке.'},en:{filters:['All projects','Stores & brands','Travel & retreats','Business & services'],count:'Projects shown',newTab:'opens in a new tab',like:'Build a similar site',note:'Team projects. Websites open in a new tab.'},ky:{filters:['Бардык долбоорлор','Дүкөндөр жана бренддер','Туризм жана эс алуу','Бизнес жана кызматтар'],count:'Көрсөтүлгөн долбоорлор',newTab:'жаңы өтмөктө ачылат',like:'Ушундай сайт каалайм',note:'Команданын долбоорлору. Сайттар жаңы өтмөктө ачылат.'}};
const categories=['all','commerce','travel','business'];
export default function Portfolio({all=false}){
 const {t,language}=useStudio();const [filter,setFilter]=useState('all');const labels=copy[language];
 const featured=['brick','autoparts','aframe','aroma','japan','calma'];
 const ordered=all?projects:[...projects].sort((a,b)=>(featured.includes(a.id)?featured.indexOf(a.id):99)-(featured.includes(b.id)?featured.indexOf(b.id):99));
 const matching=ordered.filter(p=>filter==='all'||p.category===filter);
 const visible=all?matching:matching.slice(0,6);
 return <section id="projects" className="portfolio"><div className="wrap">
 {!all?<SectionHeading label={t.workLabel} title={t.workTitle} description={t.workIntro}/>:null}
 <div className="portfolio-toolbar"><div className="portfolio-filters" role="group" aria-label={t.nav[4]}>{categories.map((v,i)=><button type="button" key={v} aria-pressed={filter===v} onClick={()=>setFilter(v)}>{labels.filters[i]} <span>{v==='all'?projects.length:projects.filter(p=>p.category===v).length}</span></button>)}</div><p className="portfolio-count" aria-live="polite">{labels.count}: {visible.length}</p></div>
 <div className="portfolio-grid">{visible.map(p=><article className={'portfolio-card portfolio-'+p.id} key={p.id} style={{'--project-color':p.color}}>
 <a className="portfolio-cover" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.name+' — '+t.openDemo+', '+labels.newTab}><CoverImage src={p.image} alt={p.type[language]+' · '+p.name}/><span className="cover-type">{p.type[language]}</span><span className="cover-brand">{p.name}</span></a>
 <div className="portfolio-body"><div className="portfolio-card-top"><h3>{p.name}</h3><span className="project-domain">{new URL(p.url).hostname.replace('.vercel.app','')}</span></div><p>{p.description[language]}</p><div className="project-tags">{p.tags[language].map(tag=><span key={tag}>{tag}</span>)}</div><div className="portfolio-actions"><a href={p.url} target="_blank" rel="noopener noreferrer">{t.openDemo}<span className="sr-only"> — {p.name}, {labels.newTab}</span></a><a href={'contact.html?project='+p.id}>{labels.like}</a></div></div>
 </article>)}</div><p className="portfolio-note">{labels.note}</p>
 {!all && <div className="portfolio-more"><a className="btn" href="work.html">{t.allDemos} <span className="portfolio-total">{projects.length}</span></a></div>}
 </div></section>;
}
