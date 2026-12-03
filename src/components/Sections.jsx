import { teamMembers } from '../team.js';
import { useStudio } from '../StudioContext.jsx';
import { Button, RichText, SectionHeading } from './UI.jsx';

export function Niches() {
  const { t } = useStudio();
  return <section id="industries"><div className="wrap">
    <SectionHeading label={t.servicesLabel} title={t.nicheTitle} description={t.nicheIntro} />
    <article className="custom-project"><div className="custom-symbol" aria-hidden="true">✳</div><div><h3>{t.customTitle}</h3><p>{t.customDescription}</p><div className="chips">{t.customTags.map(tag=><span className="chip" key={tag}>{tag}</span>)}</div></div><Button href="contact.html" primary>{t.quote}</Button></article>
    <div className="cards">{t.nicheCards.map(([title, description, chips], index) => (
      <article className="card" key={index}>
        <div className="card-icon" aria-hidden="true">{['▤', '▦', '◇'][index]}</div>
        <h3>{title}</h3><p>{description}</p>
        <div className="chips">{chips.map(chip => <span className="chip" key={chip}>{chip}</span>)}</div>
        <a className="text-link" href={`contact.html?niche=${index}`}>{t.quote}</a>
      </article>
    ))}</div>
  </div></section>;
}

export function Formats() {
  const { t } = useStudio();
  return <section id="formats" className="formats"><div className="wrap">
    <SectionHeading label={t.formatsLabel} title={t.formatsTitle} description={t.formatsIntro} />
    <div className="format-grid">{t.formatCards.map(([title, description, items, action], index) => (
      <article className={`format-card ${index ? 'featured' : ''}`} key={index}>
        <div className="format-label"><span>{t.formatNames[index]}</span><span>{index ? 'MULTI-PAGE' : 'SINGLE-PAGE'}</span></div>
        <h3>{title}</h3><p>{description}</p><ul className="checks">{items.map(item => <li key={item}>{item}</li>)}</ul>
        <Button href={`contact.html?format=${index}`} primary={index === 1}>{action}</Button>
      </article>
    ))}</div>
  </div></section>;
}

export function Projects({ all = false }) {
  const { t, setDemo } = useStudio();
  return <section><div className="wrap">
    {all ? null : <SectionHeading label={t.workLabel} title={t.workTitle} description={t.workIntro} />}
    <div className="work-grid">{t.workNames.slice(0, all ? 3 : 2).map((title, index) => (
      <article className="project" key={index}>
        <div className={`project-visual ${['', 'mall', 'business'][index]}`}>
          <div className="mini-title"><RichText text={['FORM.<br>FEEL HOME.', 'ATRIUM.<br>YOUR PLACE.', 'NORTH.<br>THINK AHEAD.'][index]} /></div>
          <div className="visual-orbit" aria-hidden="true" /><small>{t.demo.toUpperCase()} / {['RETAIL', 'SHOPPING CENTER', 'BUSINESS'][index]}</small>
        </div>
        <div className="project-info"><div><h3>{title}</h3><p>{t.workTypes[index]}</p></div>
          <button className="round-btn" type="button" data-demo={index} aria-label={`${t.openDemo}: ${title}`} onClick={() => setDemo(index)}>+</button>
        </div>
      </article>
    ))}</div>
    {all ? null : <a href="work.html" className="text-link">{t.allDemos}</a>}
  </div></section>;
}

export function Team({ compact = false }) {
  const { t, language } = useStudio();
  const TeamHeading = compact ? 'h3' : 'h2';
  const teamCopy = {
    ru: { more: 'Подробнее о команде', promise: 'Что вы получаете в работе с нами', points: [['Понятные этапы', 'Согласуем задачи, объём и критерии готовности до разработки.'],['Открытая работа', 'Показываем промежуточный результат и обсуждаем решения.'],['Готовность к передаче', 'Проверяем ключевые сценарии и передаём исходный код.']] },
    en: { more: 'Meet the whole team', promise: 'What working with us looks like', points: [['Clear stages', 'We agree on scope, goals and acceptance criteria before development.'],['Open collaboration', 'We show progress and discuss the decisions behind it.'],['A considered handover', 'We check key user journeys and deliver the source code.']] },
    ky: { more: 'Команда тууралуу кененирээк', promise: 'Биз менен иштөөдө эмнеге таяна аласыз', points: [['Түшүнүктүү этаптар', 'Иштеп чыгууга чейин максаттарды, көлөмдү жана даярдык критерийлерин макулдашабыз.'],['Ачык иштөө', 'Аралык натыйжаны көрсөтүп, чечимдерди талкуулайбыз.'],['Өткөрүп берүүгө даярдык', 'Негизги сценарийлерди текшерип, баштапкы кодду өткөрөбүз.']] },
  }[language];
  return <section className={`team-section ${compact ? '' : 'team-section-full'}`} id="studio-team"><div className="wrap">
    {compact && <SectionHeading label={t.teamLabel} title={t.teamTitle} description={t.teamIntro} />}
    <div className="team-directory">
      <div className="team-directory-heading"><TeamHeading className="team-directory-title">{t.teamPeople}</TeamHeading><span className="crew-count">{t.teamSize}</span></div>
      <div className="people-grid">{teamMembers.map(member => <article className={'person-card person-' + member.id} key={member.id}>
        <div className="person-top"><div className={'person-avatar ' + member.id} aria-hidden="true"><span>{member.initials}</span><i/></div><div className="person-title"><span className="person-role">{member.role[language]}</span><h3>{member.name[language]}</h3></div><span className="person-orbit" aria-hidden="true">◎</span></div>
        <p className="person-focus">{member.focus?.[language]}</p><div className="person-info">{member.bio?.[language] && <p className="person-bio">{member.bio[language]}</p>}{member.education?.[language] && <p className="person-education">{member.education[language]}</p>}{member.languages?.[language] && <p className="person-languages">{member.languages[language]}</p>}</div>
        <div className="person-skills">{member.skills[language].map(skill => <span key={skill}>{skill}</span>)}</div>
      </article>)}</div>
    </div>
    <div className="team-promise"><h3>{teamCopy.promise}</h3><div>{teamCopy.points.map(([title,description]) => <article key={title}><span className="promise-check" aria-hidden="true">✓</span><h4>{title}</h4><p>{description}</p></article>)}</div></div>
    {compact ? <div className="team-more"><Button href="team.html">{teamCopy.more}</Button></div> : <div className="team-band"><div>
      <div className="team-number">{15}<span>{t.teamSize.replace(/^\d+\s/, '')}</span></div>
      <p className="fine" style={{ marginTop: 35, maxWidth: 400 }}>{t.workflowNote}</p>
      <a className="text-link" href="contact.html">{t.quote}</a>
    </div><div className="workflow">{t.workflow.map(([title, description], index) => (
      <article className="flow" key={title}><b aria-hidden="true">{['◇', '✳', '⊞', '◎', '✓'][index]}</b><div><h3>{title}</h3><p>{description}</p></div></article>
    ))}</div></div>}
  </div></section>;
}

export function Process() {
  const { t } = useStudio();
  return <section><div className="wrap">
    <SectionHeading label={t.processLabel} title={t.processTitle} />
    <div className="format-grid">{t.process.map(([title, description], index) => <article className="card" key={index}><h3>{title}</h3><p>{description}</p></article>)}</div>
  </div></section>;
}

export function FAQ() {
  const { t } = useStudio();
  return <section><div className="wrap faq">
    <SectionHeading label={t.direct} title={t.faqTitle} />
    {t.faq.map(([question, answer], index) => <details key={index}><summary>{question}</summary><p>{answer}</p></details>)}
  </div></section>;
}

export function CallToAction() {
  const { t } = useStudio();
  return <section><div className="wrap"><div className="cta-band">
    <div><h2><RichText text={t.ctaTitle} /></h2><p>{t.ctaDesc}</p></div>
    <Button href="contact.html">{t.ctaButton}</Button>
  </div></div></section>;
}
