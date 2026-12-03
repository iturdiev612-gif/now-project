import { useEffect, useRef, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import { contacts, createInquiry, validateBrief } from '../lib/domain.js';
import { projects } from '../projects.js';
import { FAQ } from '../components/Sections.jsx';
import { Button, PageHead } from '../components/UI.jsx';

function InquiryForm() {
  const { t, config, setConfig, language } = useStudio();
  const selectedProject = projects.find(p => p.id === new URLSearchParams(location.search).get('project'));
  const projectPrompt = selectedProject ? ({ru:'Хочу сайт в направлении проекта ',en:'I would like a website inspired by ',ky:'Ушул долбоордун багытында сайт каалайм: '}[language] + selectedProject.name + ' (' + selectedProject.url + '). ') : '';
  const [draft, setDraft] = useState(() => ({ name: '', contact: '', brief: projectPrompt }));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const form = useRef(null);
  const confirmation = useRef(null);
  const message = submitted ? createInquiry(draft, config, t) : '';

  useEffect(() => { if (submitted) confirmation.current?.focus(); }, [submitted]);

  function editField(event) {
    const { name, value } = event.target;
    setDraft(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: false }));
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateBrief(draft);
    setErrors(nextErrors);
    const first = Object.keys(nextErrors).find(key => nextErrors[key]);
    if (first) { form.current.elements.namedItem(first).focus(); return; }
    setSubmitted(true);
  }

  if (submitted) return <div className="confirmation" tabIndex={-1} ref={confirmation}>
    <h3>{t.successTitle}</h3><p>{t.successDesc}</p><pre>{message}</pre>
    <div className="actions">
      <Button href={`${contacts.whatsapp}?text=${encodeURIComponent(message)}`} primary target="_blank" rel="noopener noreferrer">{t.send}</Button>
      <Button href={`${contacts.telegram}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">{t.writeTelegram}</Button>
      <button type="button" className="btn" onClick={() => setSubmitted(false)}>{t.edit}</button>
    </div>
  </div>;

  return <form id="project-form" ref={form} noValidate onSubmit={submit}>
    <h3 style={{ marginBottom: 28 }}>{t.formTitle}</h3>
    <div className="form-grid">
      {['name', 'contact'].map(name => <div className="form-field" key={name}>
        <label htmlFor={name}>{t[name]} *</label>
        <input type="text" id={name} name={name} required minLength={name === 'name' ? 2 : undefined}
          maxLength={name === 'name' ? 80 : 120} autoComplete={name === 'name' ? 'name' : 'off'}
          placeholder={t[`${name}Placeholder`]} value={draft[name]} onChange={editField}
          className={errors[name] ? 'invalid' : undefined} aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`} />
        <div className="error" id={`${name}-error`} aria-live="polite">{errors[name] ? t[`${name}Error`] : ''}</div>
      </div>)}
      {[
        ['niche', t.nicheNames], ['format', t.formatNames],
      ].map(([name, options]) => <div className="form-field" key={name}>
        <label htmlFor={name}>{t[name]}</label>
        <select id={name} name={name} value={config[name]} onChange={event => {
          const value = Number(event.target.value);
          setConfig(previous => ({ ...previous, [name]: value }));
        }}>{options.map((option, index) => <option key={index} value={index}>{option}</option>)}</select>
      </div>)}
      <div className="form-field full"><label htmlFor="brief">{t.brief} *</label>
        <textarea id="brief" name="brief" required minLength={15} maxLength={3000}
          placeholder={t.briefPlaceholder} value={draft.brief} onChange={editField}
          className={errors.brief ? 'invalid' : undefined} aria-invalid={Boolean(errors.brief)} aria-describedby="brief-error" />
        <div className="error" id="brief-error" aria-live="polite">{errors.brief ? t.briefError : ''}</div>
      </div>
    </div>
    <p className="form-note">{t.formNote}</p><button className="btn primary" type="submit">{t.submit}</button>
  </form>;
}

export default function Contact() {
  const { t } = useStudio();
  return <>
    <PageHead title={t.contactPage} description={t.contactDesc} label={t.nav[5]} />
    <section style={{ paddingTop: 20 }}><div className="wrap contact-grid"><aside>
      <article className="contact-card"><h3>Telegram</h3><p>{t.telegramDesc}</p>
        <a className="contact-number" href={contacts.telegram} target="_blank" rel="noopener noreferrer">+996 501 700 249</a>
        <a className="text-link" href={contacts.telegram} target="_blank" rel="noopener noreferrer">{t.writeTelegram}</a>
        <details className="qr"><summary>QR · Telegram</summary><img src="assets/telegram-qr.png" width="173" height="206" loading="lazy" alt="Telegram QR · +996 501 700 249" /></details>
      </article>
      <article className="contact-card"><h3>WhatsApp</h3><p>{t.whatsappDesc}</p>
        <a className="contact-number" href={contacts.whatsapp} target="_blank" rel="noopener noreferrer">+996 999 42 54 53</a>
        <a className="text-link" href={contacts.whatsapp} target="_blank" rel="noopener noreferrer">{t.writeWhatsApp}</a>
      </article>
    </aside><div id="form-container"><InquiryForm /></div></div></section>
    <FAQ />
  </>;
}
