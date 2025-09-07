// src/utils/validation.js
export const DDMMYYYY_REGEX = /^\d{2}-\d{2}-\d{4}$/;

export function isValidDDMMYYYY(v) {
  return DDMMYYYY_REGEX.test((v || '').trim());
}

export function cleanDDMMYYYY(v) {
  return (v || '').replace(/\s+/g, '').trim();
}

export function buildRequiredErrors(fields, obj, dateFields = []) {
  const errors = {};
  for (const f of fields) {
    const val = (obj?.[f] ?? '').toString();
    if (!val.trim()) {
      errors[f] = `${f} is required.`;
    } else if (dateFields.includes(f)) {
      if (!isValidDDMMYYYY(val.trim())) errors[f] = 'Must be in DD-MM-YYYY format.';
    }
  }
  return errors;
}
