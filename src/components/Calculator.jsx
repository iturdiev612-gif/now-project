import { useStudio } from '../StudioContext.jsx';
import { estimateScope } from '../lib/domain.js';
import { Button, SectionHeading } from './UI.jsx';

export default function Calculator() {
  const { t, config, setConfig } = useStudio();
  const estimate = estimateScope(config);

  function choose(key, value) { setConfig(previous => ({ ...previous, [key]: value })); }
  function toggleFeature(index, checked) {
    setConfig(previous => ({ ...previous, features: checked
      ? [...new Set([...previous.features, index])]
      : previous.features.filter(item => item !== index),
    }));
  }

  return <section id="calculator" className="calc-section"><div className="wrap">
    <SectionHeading label={t.calcLabel} title={t.calcTitle} description={t.calcIntro} />
    <div className="calc"><div className="calc-controls">
      {[
        ['niche', t.yourNiche, t.nicheNames],
        ['format', t.yourFormat, t.formatNames],
      ].map(([key, label, options]) => <div key={key}>
        <span className="field-title">{label}</span><div className="segmented" role="group" aria-label={label}>
          {options.map((option, index) => <button className="choice" type="button" key={index}
            data-config={key} data-value={index} aria-pressed={config[key] === index}
            onClick={() => choose(key, index)}>{option}</button>)}
        </div>
      </div>)}
      <div><span className="field-title">{t.featuresTitle}</span><div className="feature-list">
        {t.features.map((feature, index) => <label className="feature" key={index}>
          <input type="checkbox" data-feature={index} checked={config.features.includes(index)}
            onChange={event => toggleFeature(index, event.target.checked)} /><span>{feature}</span>
        </label>)}
      </div></div>
    </div><aside className="calc-summary" aria-live="polite" aria-atomic="true">
      <h3>{t.summary}</h3>
      <div className="scope-line"><span>{t.niche}</span><strong>{t.nicheNames[config.niche]}</strong></div>
      <div className="scope-line"><span>{t.format}</span><strong>{t.formatNames[config.format]}</strong></div>
      <div className="scope-line"><span>{t.scope}</span><strong>{estimate.pages} {t.pages}</strong></div>
      <div className="scope-features">{config.features.length ? config.features.map(index => t.features[index]).join(' · ') : t.baseFeatures}</div>
      <p style={{ fontSize: 12 }}>{t.estimated}</p><div className="timeline">{estimate.minimum}–{estimate.maximum} {t.weeks}</div>
      <Button href="contact.html?configured=1" primary>{t.prefill}</Button><p className="fine">{t.scopeNote}</p>
    </aside></div>
  </div></section>;
}
