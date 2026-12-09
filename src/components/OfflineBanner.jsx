import { useLang } from '../i18n/index.jsx';

// Neštandardný stav: server nie je dostupný, aplikácia pracuje lokálne.
export default function OfflineBanner({ online }) {
  const { t } = useLang();
  return (
    <div role="status" aria-live="polite">
      {!online && <p className="offline">{t('offline.banner')}</p>}
    </div>
  );
}
