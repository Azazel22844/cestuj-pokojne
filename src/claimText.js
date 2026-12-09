import { formatDate, tierLabel, tierDetail } from './i18n/format.js';

// Text zhrnutia nároku v aktuálnom jazyku.
export function claimText(c, t, locale) {
  return [
    t('claim.fileTitle', { id: c.id }),
    t('claim.fileCreated', { date: formatDate(c.createdAt, locale) }),
    t(c.kind === 'delayed' ? 'claim.fileSituationDelayed' : 'claim.fileSituationCancelled'),
    t('claim.fileClaim', { label: tierLabel(c, t) }),
    tierDetail(c, t),
    t('claim.fileDocs', { docs: c.documents.length ? c.documents.map((d) => t(`doc.${d}`)).join(', ') : t('claim.fileNoDocs') }),
  ].join('\n');
}

// Stiahnutie zhrnutia nároku ako textový súbor (bez servera).
export function downloadClaim(c, t, locale) {
  const url = URL.createObjectURL(new Blob([claimText(c, t, locale)], { type: 'text/plain;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${c.id}.txt` });
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
