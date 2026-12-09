import { useState } from 'react';
import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { documentIds } from '../../shared/data.js';
import { useLang } from '../i18n/index.jsx';

// 07 – Moje práva a doklady
export default function Documents({ back, onClaim }) {
  const { t } = useLang();
  const [checked, setChecked] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    await onClaim(documentIds.filter((d) => checked[d]));
  };

  return (
    <Screen
      title={t('docs.title')}
      onBack={back}
      actions={<Button onClick={submit} disabled={busy}>{t('docs.prepare')}</Button>}
    >
      <Card>
        <fieldset className="fieldset">
          <legend className="muted">{t('docs.legend')}</legend>
          {documentIds.map((d) => (
            <label key={d} className="check">
              <input type="checkbox" checked={!!checked[d]} onChange={(e) => setChecked({ ...checked, [d]: e.target.checked })} />
              <span>{t(`doc.${d}`)}</span>
            </label>
          ))}
        </fieldset>
      </Card>
      <p className="muted">{t('docs.hint')}</p>
    </Screen>
  );
}
