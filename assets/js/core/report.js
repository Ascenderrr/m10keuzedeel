export const REPORT_TYPE_LABELS = Object.freeze({
  afval: 'Afval en grofvuil',
  straatmeubilair: 'Straatmeubilair en verlichting',
  groen: 'Groen en bomen',
  verkeer: 'Verkeer en parkeren',
  water: 'Water en riool',
  overig: 'Iets anders'
});

export function isKnownReportType(type) {
  return Object.hasOwn(REPORT_TYPE_LABELS, type);
}

export function createReport(values, { now = new Date(), id } = {}) {
  const resolvedId =
    id ??
    (typeof globalThis.crypto?.randomUUID === 'function'
      ? globalThis.crypto.randomUUID()
      : `report-${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`);

  const year = now.getFullYear();
  const suffix = String(resolvedId)
    .replace(/[^a-z0-9]/gi, '')
    .slice(-4)
    .toUpperCase()
    .padStart(4, '0');

  return {
    id: resolvedId,
    reference: `M-${year}-${suffix}`,
    type: values.type,
    typeLabel: REPORT_TYPE_LABELS[values.type] ?? values.type,
    location: String(values.location ?? '').trim(),
    description: String(values.description ?? '').trim(),
    name: String(values.name ?? '').trim(),
    email: String(values.email ?? '').trim(),
    consent: Boolean(values.consent),
    status: 'Ontvangen (demo)',
    createdAt: now.toISOString()
  };
}
