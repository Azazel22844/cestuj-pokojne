// Tenká vrstva nad REST API. Pri chybe sa vyhodí výnimka a aplikácia prejde do offline režimu.
async function request(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${url}: ${res.status}`);
  return res.json();
}

export const api = {
  getState: () => request('GET', '/api/state'),
  saveTrip: (trip) => request('PUT', '/api/saved-trips', trip),
  setAlert: (key, on) => request('PUT', `/api/alerts/${key}`, { on }),
  refreshDelay: () => request('POST', '/api/delay/refresh'),
  createClaim: (kind, documents) => request('POST', '/api/claims', { kind, documents }),
  reset: () => request('POST', '/api/reset'),
};
