import { isKnownReportType } from './report.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateReport(values) {
  const errors = {};
  const type = String(values?.type ?? '').trim();
  const location = String(values?.location ?? '').trim();
  const description = String(values?.description ?? '').trim();
  const name = String(values?.name ?? '').trim();
  const email = String(values?.email ?? '').trim();

  if (!type) {
    errors.type = 'Kies een onderwerp voor uw melding.';
  } else if (!isKnownReportType(type)) {
    errors.type = 'Kies een onderwerp uit de lijst.';
  }

  if (!location) {
    errors.location = 'Vul de locatie van de melding in.';
  } else if (location.length < 3) {
    errors.location = 'Vul een locatie in van minimaal 3 tekens.';
  } else if (location.length > 120) {
    errors.location = 'Gebruik maximaal 120 tekens voor de locatie.';
  }

  if (!description) {
    errors.description = 'Beschrijf wat u ziet.';
  } else if (description.length < 10) {
    errors.description = 'Beschrijf de melding in minimaal 10 tekens.';
  } else if (description.length > 1000) {
    errors.description = 'Gebruik maximaal 1000 tekens voor de omschrijving.';
  }

  if (!values?.consent) {
    errors.consent = 'Bevestig dat u begrijpt dat de melding alleen op dit apparaat wordt opgeslagen.';
  }

  if (name.length > 80) {
    errors.name = 'Gebruik maximaal 80 tekens voor uw naam.';
  }

  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = 'Vul een geldig e-mailadres in of laat het veld leeg.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
