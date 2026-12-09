import { useLang } from '../i18n/index.jsx';

// Prepínač jazyka (SK / EN) v pravom hornom rohu.
export default function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang" role="group" aria-label={t('lang.label')}>
      {['sk', 'en'].map((l) => (
        <button key={l} type="button" className="lang__btn" aria-pressed={lang === l} lang={l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
