import { useStudio } from '../StudioContext.jsx';
import { contacts } from '../lib/domain.js';

export default function MessengerDock() {
  const { language, t } = useStudio();
  const label = { ru: 'Написать нам', ky: 'Бизге жазыңыз', en: 'Message us' }[language];
  return <aside className="messenger-dock" aria-label={label}>
    <a className="messenger-link telegram" href={contacts.telegram} target="_blank" rel="noopener noreferrer" title={t.writeTelegram}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m20.7 4-3.3 16c-.2 1-1 1.2-1.7.6l-5-3.7-2.4 2.3c-.3.3-.5.5-.9.5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.3L5 13.2l-4.9-1.5c-1-.3-1-1 .2-1.5L19.5 2.8c.9-.3 1.5.2 1.2 1.2Z" fill="currentColor" /></svg>
      <span>Telegram</span>
    </a>
    <a className="messenger-link whatsapp" href={contacts.whatsapp} target="_blank" rel="noopener noreferrer" title={t.writeWhatsApp}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 3.9A11 11 0 0 0 2.7 17.2L1.2 23l6-1.6A11 11 0 0 0 20 3.9ZM12.2 21a9 9 0 0 1-4.6-1.3l-.4-.2-3.6 1 1-3.5-.3-.4A9 9 0 1 1 12.2 21Z" fill="currentColor" /><path d="M8.4 6.7c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.1-1.1 2.7s1.2 3.1 1.4 3.3c.1.2 2.3 3.5 5.5 4.9.8.4 1.4.6 1.9.7.8.3 1.5.2 2 .2.6-.1 1.8-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.4l-2.1-1c-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.3.2-.6.1s-1.2-.4-2.3-1.4a9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-.7-1.7Z" fill="currentColor" /></svg>
      <span>WhatsApp</span>
    </a>
  </aside>;
}
