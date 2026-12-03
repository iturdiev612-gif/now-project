export const languages = ['ru', 'ky', 'en'];
export const themes = ['lime', 'ice', 'lilac', 'coral'];
export const contacts = {
  telegram: 'https://t.me/+996501700249',
  whatsapp: 'https://wa.me/996999425453',
};

export function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export function writeStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* Preferences are optional when browser storage is disabled. */ }
}

export function normalizeConfig(value) {
  const candidate = value && typeof value === 'object' ? value : {};
  return {
    niche: [0, 1, 2].includes(candidate.niche) ? candidate.niche : 0,
    format: [0, 1].includes(candidate.format) ? candidate.format : 0,
    features: Array.isArray(candidate.features)
      ? [...new Set(candidate.features.filter(index => [0, 1, 2, 3].includes(index)))]
      : [2],
  };
}

export function initialConfig() {
  const config = normalizeConfig(readStorage('wc10-config', null));
  const params = new URLSearchParams(location.search);
  for (const [key, maximum] of [['niche', 2], ['format', 1]]) {
    const value = params.get(key);
    if (value !== null && /^\d$/.test(value) && Number(value) <= maximum) {
      config[key] = Number(value);
    }
  }
  return config;
}

export function estimateScope(config) {
  const weights = [1, 2, 0.5, 1];
  const complexity = config.features.reduce((sum, index) => sum + weights[index], 0);
  const minimum = Math.ceil((config.format ? 4 : 1) + complexity);
  return {
    pages: config.format
      ? `${5 + config.features.length}–${8 + config.features.length * 2}`
      : '1–3',
    minimum,
    maximum: minimum + (config.format ? 3 : 1),
  };
}

export function validateBrief(draft) {
  const contact = draft.contact.trim();
  const digits = contact.replace(/\D/g, '');
  const validContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
    || /^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(contact)
    || (/^\+?[\d\s()\-.]+$/.test(contact) && digits.length >= 7 && digits.length <= 15);
  return {
    name: draft.name.trim().length < 2,
    contact: !validContact,
    brief: draft.brief.trim().length < 15,
  };
}

export function createInquiry(draft, config, t) {
  return [
    t.requestTitle,
    `${t.name}: ${draft.name.trim()}`,
    `${t.contact}: ${draft.contact.trim()}`,
    `${t.niche}: ${t.nicheNames[config.niche]}`,
    `${t.format}: ${t.formatNames[config.format]}`,
    `${t.selectedFeatures}: ${config.features.map(index => t.features[index]).join(', ') || t.baseFeatures}`,
    '',
    draft.brief.trim(),
  ].join('\n');
}
