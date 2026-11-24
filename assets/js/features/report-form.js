import { loadReportTypes } from '../core/data-store.js';
import { validateReport } from '../core/validation.js';
import { createReport } from '../core/report.js';
import { loadReports, saveReport, deleteReport } from '../core/storage.js';
import { formatDate } from '../core/format.js';
import { announce, focusElement, setBusy } from '../core/a11y.js';
import { setFieldError, clearFieldError } from '../components/form-field.js';
import { showErrorSummary } from '../components/error-summary.js';
import { createEmptyState } from '../components/empty-state.js';

const FIELD_LABELS = {
  type: 'Soort melding',
  location: 'Locatie',
  description: 'Omschrijving',
  name: 'Naam',
  email: 'E-mailadres',
  consent: 'Bevestiging'
};

export async function initReportForm() {
  const form = document.getElementById('report-form');
  const formPanel = document.getElementById('report-form-panel');
  const confirmation = document.getElementById('report-confirmation');
  const summary = document.getElementById('error-summary');
  const statusRegion = document.getElementById('report-form-status');
  const savedRegion = document.getElementById('saved-reports');
  const savedStatus = document.getElementById('saved-status');
  const savedTitle = document.getElementById('saved-title');
  const dialog = document.getElementById('delete-dialog');
  const deleteCancel = dialog?.querySelector('[data-delete-cancel]');
  const deleteConfirm = dialog?.querySelector('[data-delete-confirm]');

  if (!form || !formPanel || !confirmation || !savedRegion) return;

  const fields = {
    type: document.getElementById('report-type'),
    location: document.getElementById('report-location'),
    description: document.getElementById('report-description'),
    name: document.getElementById('report-name'),
    email: document.getElementById('report-email'),
    consent: document.getElementById('report-consent')
  };

  if (Object.values(fields).some((field) => !field)) return;

  let submitted = false;
  let pendingDelete = null;
  let deleteTrigger = null;
  let deleteSucceeded = false;
  let storedAlert = null;

  const readValues = () => ({
    type: fields.type.value,
    location: fields.location.value,
    description: fields.description.value,
    name: fields.name.value,
    email: fields.email.value,
    consent: fields.consent.checked
  });

  const clearAllErrors = () => {
    for (const field of Object.values(fields)) clearFieldError(field);
    if (summary) {
      summary.replaceChildren();
      summary.hidden = true;
    }
  };

  const renderErrors = (result, { focusSummary = false } = {}) => {
    const entries = Object.entries(result.errors).map(([key, message]) => ({
      field: fields[key],
      label: FIELD_LABELS[key] ?? key,
      message
    }));

    for (const [key, field] of Object.entries(fields)) {
      if (result.errors[key]) setFieldError(field, result.errors[key]);
      else clearFieldError(field);
    }

    if (summary) showErrorSummary(summary, entries);

    if (entries.length > 0 && focusSummary) {
      focusElement(summary);
    }
  };

  const removeStoredAlert = () => {
    storedAlert?.remove();
    storedAlert = null;
  };

  const showStoredAlert = (message) => {
    removeStoredAlert();
    storedAlert = document.createElement('div');
    storedAlert.className = 'alert';
    storedAlert.setAttribute('role', 'alert');
    const text = document.createElement('p');
    text.textContent = message;
    storedAlert.append(text);
    formPanel.prepend(storedAlert);
  };

  const renderSavedReports = ({ announceChange = false } = {}) => {
    const reports = loadReports();
    savedRegion.replaceChildren();

    if (reports.length === 0) {
      savedRegion.append(
        createEmptyState({
          title: 'Nog geen meldingen',
          text: 'Als u een melding opslaat, verschijnt die hier. De melding blijft in deze browser.'
        })
      );
    } else {
      for (const report of reports) {
        const article = document.createElement('article');
        article.className = 'saved-report';

        const head = document.createElement('div');
        head.className = 'saved-report__head';

        const title = document.createElement('h3');
        title.className = 'saved-report__title';
        title.textContent = report.typeLabel;

        const status = document.createElement('span');
        status.className = 'badge';
        status.textContent = report.status;

        head.append(title, status);

        const meta = document.createElement('p');
        meta.className = 'saved-report__meta';
        const time = document.createElement('time');
        time.dateTime = report.createdAt;
        time.textContent = formatDate(String(report.createdAt).slice(0, 10));
        meta.append(time, ` · ${report.reference}`);

        const location = document.createElement('p');
        location.className = 'saved-report__location';
        const locationLabel = document.createElement('strong');
        locationLabel.textContent = 'Locatie: ';
        location.append(locationLabel, report.location);

        const description = document.createElement('p');
        description.className = 'saved-report__description';
        description.textContent = report.description;

        const remove = document.createElement('button');
        remove.className = 'button button--ghost';
        remove.type = 'button';
        remove.dataset.deleteId = report.id;
        remove.setAttribute('aria-label', `Melding ${report.reference} verwijderen`);
        remove.textContent = 'Verwijderen';

        article.append(head, meta, location, description, remove);
        savedRegion.append(article);
      }
    }

    if (savedStatus) {
      savedStatus.textContent =
        reports.length === 1
          ? '1 melding opgeslagen op dit apparaat.'
          : `${reports.length} meldingen opgeslagen op dit apparaat.`;
    }

    if (announceChange) {
      const countText =
        reports.length === 1
          ? '1 melding opgeslagen op dit apparaat.'
          : `${reports.length} meldingen opgeslagen op dit apparaat.`;
      announce(`Melding verwijderd. ${countText}`, savedStatus);
    }
  };

  const showConfirmation = (report) => {
    const reference = confirmation.querySelector('[data-report-reference]');
    if (reference) reference.textContent = report.reference;

    formPanel.hidden = true;
    confirmation.hidden = false;

    const heading = confirmation.querySelector('h2');
    focusElement(heading);
    announce(
      `Melding opgeslagen met referentie ${report.reference}. Er is niets naar de gemeente verstuurd.`,
      statusRegion
    );
  };

  const resetForm = () => {
    form.reset();
    submitted = false;
    clearAllErrors();
    removeStoredAlert();
    confirmation.hidden = true;
    formPanel.hidden = false;
    fields.type.focus();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitted = true;
    removeStoredAlert();

    const result = validateReport(readValues());
    renderErrors(result, { focusSummary: true });
    if (!result.valid) {
      announce('De melding bevat fouten. Herstel de punten in de samenvatting.', statusRegion);
      return;
    }

    const report = createReport(readValues());
    const saved = saveReport(report);

    if (!saved.ok) {
      showStoredAlert(saved.error);
      announce(saved.error, statusRegion);
      return;
    }

    renderSavedReports();
    showConfirmation(report);
  });

  form.addEventListener('input', () => {
    if (!submitted) return;
    renderErrors(validateReport(readValues()));
  });

  form.addEventListener('change', () => {
    if (!submitted) return;
    renderErrors(validateReport(readValues()));
  });

  document.querySelector('[data-new-report]')?.addEventListener('click', resetForm);

  document.querySelector('[data-view-reports]')?.addEventListener('click', () => {
    if (!savedTitle) return;
    savedTitle.tabIndex = -1;
    savedTitle.scrollIntoView({ block: 'start' });
    savedTitle.focus();
  });

  savedRegion.addEventListener('click', (event) => {
    const button = event.target.closest('[data-delete-id]');
    if (!button || !dialog) return;

    pendingDelete = button.dataset.deleteId;
    deleteTrigger = button;
    deleteSucceeded = false;
    dialog.showModal();
  });

  deleteCancel?.addEventListener('click', () => dialog.close());

  deleteConfirm?.addEventListener('click', () => {
    if (!pendingDelete) return;
    const result = deleteReport(pendingDelete);
    if (!result.ok) {
      dialog.close();
      announce(result.error, savedStatus);
      return;
    }
    deleteSucceeded = true;
    dialog.close();
  });

  dialog?.addEventListener('close', () => {
    if (deleteSucceeded) {
      renderSavedReports({ announceChange: true });
      if (savedTitle) focusElement(savedTitle);
    } else {
      deleteTrigger?.focus();
    }
    pendingDelete = null;
    deleteTrigger = null;
    deleteSucceeded = false;
  });

  const submitButton = form.querySelector('button[type="submit"]');

  const loadTypes = async () => {
    removeStoredAlert();
    setBusy(fields.type, true);
    try {
      const types = await loadReportTypes();
      const options = types
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((type) => {
          const option = document.createElement('option');
          option.value = type.id;
          option.textContent = type.label;
          return option;
        });
      fields.type.append(...options);
      if (submitButton) submitButton.disabled = false;
    } catch (error) {
      console.error('Report types failed:', error);
      if (submitButton) submitButton.disabled = true;
      showStoredAlert('De onderwerpen konden niet worden geladen. Probeer het opnieuw.');
    } finally {
      setBusy(fields.type, false);
    }
  };

  renderSavedReports();
  await loadTypes();
}
