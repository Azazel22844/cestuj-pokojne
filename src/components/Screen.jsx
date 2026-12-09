import { useEffect, useRef } from 'react';
import Header from './Header.jsx';

// Jednotná kostra obrazovky: horná lišta, nadpis, obsah, spodné akcie.
export default function Screen({ title, onBack, children, actions }) {
  const titleRef = useRef(null);

  // Pri zmene obrazovky presunieme fokus na nadpis (čítačky obrazovky + klávesnica).
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <main className="screen">
      <Header onBack={onBack} />
      <section className="screen__content">
        <h1 className="title" tabIndex={-1} ref={titleRef}>{title}</h1>
        {children}
      </section>
      {actions && <div className="screen__actions">{actions}</div>}
    </main>
  );
}
