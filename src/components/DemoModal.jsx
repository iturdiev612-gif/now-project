import { useEffect, useRef, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';
import { Button } from './UI.jsx';

function DemoContent({ type, close }) {
  const { t } = useStudio();
  const dialog = useRef(null);
  const [filter, setFilter] = useState(0);
  const [cart, setCart] = useState(0);
  const [selected, setSelected] = useState(null);
  const filters = type === 0 ? t.demoFilters : t.mallFilters;
  const items = type === 0 ? t.demoProducts : type === 1 ? t.tenants : t.businessServices;

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function closeOnBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
  }

  return <dialog className="dialog" id="demo-dialog" ref={dialog} aria-labelledby="demo-title"
    onCancel={event => { event.preventDefault(); close(); }} onClick={closeOnBackdrop}>
    <div className="dialog-head"><h3 id="demo-title">{t.workNames[type]}</h3>
      <button type="button" className="round-btn" aria-label={t.demoClose} onClick={close}>×</button>
    </div>
    {type < 2 ? <div className="demo-tools" role="group" aria-label={t.features[1]}>
      {filters.map((name, index) => <button className="choice" type="button" key={index} data-filter={index}
        aria-pressed={filter === index} onClick={() => setFilter(index)}>{name}</button>)}
    </div> : null}
    <div className="demo-products">{items.map((name, index) => {
      const category = type === 0 ? (index === 2 ? 2 : 1) : (index === 1 ? 2 : 1);
      if (type < 2 && filter && category !== filter) return null;
      return <article className="demo-product" key={index}>
        <div className="object" aria-hidden="true">{(type === 0 ? ['◩', '▰', '◉'] : type === 1 ? ['F', 'S', 'B'] : ['◇', '⌘', '✳'])[index]}</div>
        <h4>{name}</h4><p>{type === 1 ? `${t.floor} ${category}` : t.demo}</p>
        <button type="button" onClick={() => type === 0 ? setCart(count => count + 1) : setSelected(index)}>
          {type === 0 ? t.add : type === 1 ? t.view : t.choose}
        </button>
      </article>;
    })}</div>
    <div className="demo-status" role="status" style={{ marginTop: 20 }}>
      {type === 0 ? `${cart ? `${t.added}. ` : ''}${t.cart}: ${cart}`
        : selected !== null ? `${type === 1 ? t.mallSelected : t.businessSelected}: ${items[selected]}` : ''}
    </div>
    <p className="demo-notice">{t.demoDisclaimer}</p>
    <Button href={`contact.html?niche=${type}&format=1`} primary>{t.demoRequest}</Button>
  </dialog>;
}

export default function DemoModal() {
  const { demo, setDemo } = useStudio();
  return demo === null ? null : <DemoContent key={demo} type={demo} close={() => setDemo(null)} />;
}
