// Karta: ak dostane onClick, je to tlačidlo (prístupné klávesnicou).
// Prístupný názov tvorí viditeľný text karty (pravidlo WCAG „Label in Name“).
export default function Card({ onClick, children }) {
  if (onClick) {
    return (
      <button type="button" className="card" onClick={onClick}>
        {children}
      </button>
    );
  }
  return <div className="card">{children}</div>;
}
