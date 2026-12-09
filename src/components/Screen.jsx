import { useEffect, useRef } from 'react';

// Jednotná kostra obrazovky: tlačidlo „Späť“ vľavo, nadpis, obsah, spodné akcie.
export default function Screen({ title, onBack, children, actions }) {
  const titleRef = useRef(null);

  // Pri zmene obrazovky presunieme fokus na nadpis (čítačky obrazovky + klávesnica).
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <main className="screen">
      <header className="screen__header">
        {onBack && (
          <button type="button" className="btn-back" onClick={onBack}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Späť
          </button>
        )}
      </header>
      <section className="screen__content">
        <h1 className="title" tabIndex={-1} ref={titleRef}>{title}</h1>
        {children}
      </section>
      {actions && <div className="screen__actions">{actions}</div>}
    </main>
  );
}
