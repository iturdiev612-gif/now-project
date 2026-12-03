import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './forge.css';
import './studio.css';
import './theme.css';
import './emerald.css';
import './cosmos.css';
import './handwriting.css';

async function start() {
  // Avoid an unstyled app when production CSS is still arriving over a slow link.
  const styles = [...document.querySelectorAll('link[data-app-styles]')];
  await Promise.all(styles.map(link => {
    if (link.dataset.failed) return Promise.reject(new Error('Stylesheet unavailable'));
    if (link.sheet) return Promise.resolve();
    return new Promise((resolve, reject) => {
      link.addEventListener('load', resolve, { once: true });
      link.addEventListener('error', reject, { once: true });
    });
  }));
  createRoot(document.getElementById('app')).render(<StrictMode><App /></StrictMode>);
}

start().catch(() => {
  const status = document.getElementById('loading-status');
  const retry = document.getElementById('loading-retry');
  const message = {
    ru: 'Не удалось загрузить сайт. Проверьте интернет и повторите попытку.',
    en: 'Unable to load the website. Check your connection and try again.',
    ky: 'Сайт жүктөлгөн жок. Интернетти текшерип, кайра аракет кылыңыз.',
  };
  if (status) status.textContent = message[document.documentElement.lang] || message.ru;
  if (retry) retry.hidden = false;
});

