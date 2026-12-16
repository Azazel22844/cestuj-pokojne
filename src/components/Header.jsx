import LangSwitch from './LangSwitch.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { useLang } from '../i18n/index.jsx';

// Horná lišta: „Späť“ vľavo, prepínač témy a jazyka vpravo.
export default function Header({ onBack }) {
  const { t } = useLang();
  return (
    <header className="screen__header">
      {onBack ? (
        <button type="button" className="btn-back" onClick={onBack}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t('common.back')}
        </button>
      ) : <span />}
      <div className="header__tools">
        <ThemeToggle />
        <LangSwitch />
      </div>
    </header>
  );
}
