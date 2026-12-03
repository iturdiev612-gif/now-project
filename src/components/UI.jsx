import { Fragment } from 'react';

// Translate the two supported editorial tags into React elements, never raw HTML.
export function RichText({ text = '' }) {
  const pieces = String(text).split(/(<span>[\s\S]*?<\/span>)/g);
  const lines = value => value.split(/<br\s*\/?>/i).map((line, index) => (
    <Fragment key={index}>{index > 0 ? <br /> : null}{line}</Fragment>
  ));
  return pieces.map((piece, index) => piece.startsWith('<span>')
    ? <span key={index}>{lines(piece.slice(6, -7))}</span>
    : <Fragment key={index}>{lines(piece)}</Fragment>);
}

export function Button({ children, primary = false, className = '', ...props }) {
  return <a className={`btn ${primary ? 'primary' : ''} ${className}`} {...props}>{children}</a>;
}

export function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}

export function SectionHeading({ label, title, description }) {
  return (
    <div className="section-top">
      <div><Eyebrow>{label}</Eyebrow><h2><RichText text={title} /></h2></div>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function PageHead({ title, description, label }) {
  return (
    <section className="page-head"><div className="wrap">
      <Eyebrow>{label}</Eyebrow><h1><RichText text={title} /></h1><p>{description}</p>
    </div></section>
  );
}
