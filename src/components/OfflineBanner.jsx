// Neštandardný stav: server nie je dostupný, aplikácia pracuje lokálne.
export default function OfflineBanner({ online }) {
  return (
    <div role="status" aria-live="polite">
      {!online && (
        <p className="offline">Server nie je dostupný. Aplikácia pracuje offline a zmeny sa ukladajú len v tomto okne.</p>
      )}
    </div>
  );
}
