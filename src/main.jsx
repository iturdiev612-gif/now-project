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
  // Keep the initial HTML skeleton visible briefly, including on cached visits.
  // On slow connections it stays until the real styles and app are ready.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elapsed = performance.now() - (window.forgeLoadingStarted || 0);
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  await Promise.all([
    wait(reduced ? 0 : Math.max(0, 1800 - elapsed)),
    Promise.race([
      Promise.all([
        document.fonts.load('600 32px Manrope', 'Добро пожаловать'),
        document.fonts.load('600 40px "Forge Hand"', 'Разработчиков AROMA DONNA'),
      ]).catch(() => {}),
      wait(2500),
    ]),
  ]);
  const skeleton = document.getElementById('site-loading');
  if (skeleton && !reduced) {
    skeleton.classList.add('is-leaving');
    await wait(300);
  }
  window.forgeLoadingCleanup?.();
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

