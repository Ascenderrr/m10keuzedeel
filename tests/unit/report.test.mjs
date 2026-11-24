import test from 'node:test';
import assert from 'node:assert/strict';
import { validateReport } from '../../assets/js/core/validation.js';
import { createReport } from '../../assets/js/core/report.js';

const valid = {
  type: 'afval',
  location: 'Prinsengracht 1',
  description: 'Er ligt grofvuil op de stoep.',
  name: '',
  email: '',
  consent: true
};

test('accepts a complete report', () => {
  assert.deepEqual(validateReport(valid), { valid: true, errors: {} });
});

test('requires type, location, description, and consent', () => {
  const result = validateReport({
    type: '',
    location: '',
    description: '',
    name: '',
    email: '',
    consent: false
  });
  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ['consent', 'description', 'location', 'type']);
});

test('enforces the description length and optional email', () => {
  assert.match(validateReport({ ...valid, description: 'kort' }).errors.description, /10/);
  assert.match(validateReport({ ...valid, description: 'x'.repeat(1001) }).errors.description, /1000/);
  assert.match(validateReport({ ...valid, email: 'geen-email' }).errors.email, /e-mailadres/i);
  assert.equal(validateReport({ ...valid, email: '' }).valid, true);
});

test('creates a versioned, human-readable report', () => {
  const report = createReport(valid, { now: new Date('2026-11-24T10:00:00Z'), id: 'test-id' });
  assert.equal(report.id, 'test-id');
  assert.match(report.reference, /^M-2026-[A-Z0-9]{4}$/);
  assert.equal(report.status, 'Ontvangen (demo)');
  assert.equal(report.typeLabel, 'Afval en grofvuil');
});
