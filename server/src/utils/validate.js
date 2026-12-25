import { BLOOD_GROUPS, REQUEST_STATUSES, URGENCY_LEVELS } from './constants.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;

export function isNonEmpty(value, min = 1, max = 200) {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;
}

export function validateRegister({ name, email, password, phone }) {
  const errors = {};
  if (!isNonEmpty(name, 2, 80)) errors.name = 'Name must be 2–80 characters.';
  if (!email || !EMAIL_RE.test(String(email).toLowerCase())) errors.email = 'Enter a valid email address.';
  if (!password || String(password).length < 8) errors.password = 'Password must be at least 8 characters.';
  if (!phone || !PHONE_RE.test(String(phone).trim())) errors.phone = 'Enter a valid phone number.';
  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email || !EMAIL_RE.test(String(email).toLowerCase())) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Password is required.';
  return errors;
}

export function validateDonor({ name, bloodGroup, city, area, available, shareContactConsent }) {
  const errors = {};
  if (!isNonEmpty(name, 2, 80)) errors.name = 'Donor name must be 2–80 characters.';
  if (!BLOOD_GROUPS.includes(bloodGroup)) errors.bloodGroup = 'Select a valid blood group.';
  if (!isNonEmpty(city, 2, 80)) errors.city = 'City is required.';
  if (area != null && area !== '' && !isNonEmpty(String(area), 1, 80)) errors.area = 'Area must be 1–80 characters.';
  if (typeof available !== 'boolean') errors.available = 'Availability must be true or false.';
  if (shareContactConsent !== true) {
    errors.shareContactConsent = 'Consent is required to register as a donor.';
  }
  return errors;
}

export function validateBloodRequest({ bloodGroup, city, hospitalName, urgency, notes }) {
  const errors = {};
  if (!BLOOD_GROUPS.includes(bloodGroup)) errors.bloodGroup = 'Select a valid blood group.';
  if (!isNonEmpty(city, 2, 80)) errors.city = 'City is required.';
  if (!isNonEmpty(hospitalName, 2, 120)) errors.hospitalName = 'Hospital name is required.';
  if (!URGENCY_LEVELS.includes(urgency)) errors.urgency = 'Select a valid urgency level.';
  if (notes != null && notes !== '' && String(notes).length > 500) errors.notes = 'Notes must be 500 characters or fewer.';
  return errors;
}

export function isValidStatus(status) {
  return REQUEST_STATUSES.includes(status);
}

export function hasKeys(errors) {
  return Object.keys(errors).length > 0;
}
