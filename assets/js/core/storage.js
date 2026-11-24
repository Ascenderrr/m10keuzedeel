export const STORAGE_KEY = 'gemeente-demo:reports:v1';

function getStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

function isReport(value) {
  return (
    value &&
    typeof value === 'object' &&
    typeof value.id === 'string' &&
    typeof value.reference === 'string' &&
    typeof value.type === 'string' &&
    typeof value.typeLabel === 'string' &&
    typeof value.location === 'string' &&
    typeof value.description === 'string' &&
    typeof value.status === 'string' &&
    typeof value.createdAt === 'string'
  );
}

export function loadReports() {
  const storage = getStorage();
  if (!storage) return [];

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isReport);
  } catch {
    return [];
  }
}

function persist(reports) {
  const storage = getStorage();
  if (!storage) {
    return { ok: false, error: 'De browser blokkeert lokale opslag. Meldingen kunnen niet worden bewaard.' };
  }

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(reports));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'De melding kon niet lokaal worden opgeslagen. Controleer of uw browser opslag toestaat.'
    };
  }
}

export function saveReport(report) {
  if (!isReport(report)) {
    return { ok: false, error: 'De melding is onvolledig en kon niet worden opgeslagen.' };
  }

  const reports = loadReports().filter((item) => item.id !== report.id);
  return persist([report, ...reports]);
}

export function deleteReport(id) {
  const reports = loadReports();
  const next = reports.filter((item) => item.id !== id);
  if (next.length === reports.length) {
    return { ok: false, error: 'De melding is niet gevonden.' };
  }
  return persist(next);
}
