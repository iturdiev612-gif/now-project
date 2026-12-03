import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { content } from './content.js';
import { initialConfig, languages, readStorage, writeStorage } from './lib/domain.js';

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = readStorage('wc10-language', 'ru');
    return languages.includes(saved) ? saved : 'ru';
  });
  const [config, setConfig] = useState(initialConfig);
  const [demo, setDemo] = useState(null);
  const previousLanguage = useRef(languages.indexOf(language));
  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = language;
    writeStorage('wc10-language', language);
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = 'forge-emerald';
    delete document.documentElement.dataset.forgeCursor;
  }, []);

  useEffect(() => { writeStorage('wc10-config', config); }, [config]);

  function changeLanguage(next) {
    if (next === language) return;
    previousLanguage.current = languages.indexOf(language);
    setLanguage(next);
  }

  return (
    <StudioContext.Provider value={{
      language, changeLanguage, previousLanguage: previousLanguage.current,
      config, setConfig, demo, setDemo, t,
    }}>
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const studio = useContext(StudioContext);
  if (!studio) throw new Error('StudioProvider is required.');
  return studio;
}
