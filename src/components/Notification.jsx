import { useEffect } from 'react';
import { useLang } from '../i18n/index.jsx';

// Oznámenie v štýle iPhonu (banner zhora): názov aplikácie, „teraz“, nadpis a text.
export default function Notification({ notice, onClose }) {
  const { t } = useLang();
  const id = notice?.id;
  useEffect(() => {
    if (!id) return undefined;
    const t = setTimeout(onClose, 6000);
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); };
  }, [id, onClose]);

  return (
    <div role="status" aria-live="polite">
      {notice && (
        <button type="button" className="notif" key={notice.id} onClick={onClose}>
          <span className="notif__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="3" width="14" height="14" rx="3" />
              <path d="M5 11h14M9 21l2-4M15 21l-2-4" />
              <circle cx="9" cy="14" r=".6" fill="currentColor" />
              <circle cx="15" cy="14" r=".6" fill="currentColor" />
            </svg>
          </span>
          <span className="notif__text">
            <span className="notif__meta"><span>Cestuj pokojne</span><span>{t('common.now')}</span></span>
            <span className="notif__title">{notice.title}</span>
            <span className="notif__body">{notice.body}</span>
          </span>
        </button>
      )}
    </div>
  );
}
