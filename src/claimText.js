export const formatDate = (iso) =>
  new Date(iso).toLocaleString('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export function claimText(c) {
  return [
    `Nárok ${c.id}`,
    `Vytvorený: ${formatDate(c.createdAt)}`,
    `Situácia: ${c.kind === 'delayed' ? 'meškajúci spoj Poprad → Košice' : 'zrušený spoj Košice → Žilina'}`,
    `Nárok: ${c.label}`,
    c.detail,
    `Doklady: ${c.documents.length ? c.documents.join(', ') : 'zatiaľ žiadne'}`,
  ].join('\n');
}

// Stiahnutie zhrnutia nároku ako textový súbor (bez servera).
export function downloadClaim(c) {
  const url = URL.createObjectURL(new Blob([claimText(c)], { type: 'text/plain;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${c.id}.txt` });
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
