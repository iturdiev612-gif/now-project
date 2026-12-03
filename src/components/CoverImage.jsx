import { useCallback, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';

const copy = {
  ru: 'Не удалось загрузить изображение',
  en: 'Unable to load the image',
  ky: 'Сүрөт жүктөлгөн жок',
};

export default function CoverImage({ src, alt }) {
  const { language } = useStudio();
  const [status, setStatus] = useState('loading');
  // The ref also catches cached images that finish before React binds onLoad.
  const bindImage = useCallback(node => {
    if (node?.complete) setStatus(node.naturalWidth ? 'loaded' : 'error');
  }, []);
  return <>
    {status !== 'loaded' && <span className={`image-placeholder ${status === 'error' ? 'is-error' : ''}`} aria-hidden={status !== 'error'}>
      {status === 'error' && <span role="status">{copy[language]}</span>}
    </span>}
    <img ref={bindImage} src={src} alt={alt} width="1200" height="750" loading="lazy" decoding="async"
      className={status === 'loaded' ? 'is-loaded' : status === 'error' ? 'has-error' : 'is-loading'}
      onLoad={() => setStatus('loaded')} onError={() => setStatus('error')} />
  </>;
}
