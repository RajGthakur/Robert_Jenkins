import {
  GROWTH_FOCUS_OPTIONS,
  VALIDATION_LIMITS,
  VALIDATION_MESSAGES,
} from '../data/landingContent.js';

// Matches standard email format without whitespace
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Supports international Unicode letters plus common name punctuation (spaces, ., ', -)
const NAME_PATTERN = /^[\p{L}][\p{L}\s.'-]*$/u;

const VALID_FOCUS_VALUES = new Set(GROWTH_FOCUS_OPTIONS.map((opt) => opt.value));

/**
 * Validates a single registration field and returns an actionable error message,
 * or an empty string when the value satisfies all constraints.
 *
 * @param {'name' | 'email' | 'focus' | 'consent'} fieldName - Field identifier.
 * @param {string | boolean} value - Current controlled field value.
 * @returns {string} Error message or ''.
 */
export function validateField(fieldName, value) {
  switch (fieldName) {
    case 'name': {
      const trimmed = typeof value === 'string' ? value.trim() : '';
      if (!trimmed) {
        return VALIDATION_MESSAGES.nameRequired;
      }
      if (
        trimmed.length < VALIDATION_LIMITS.nameMinLength ||
        trimmed.length > VALIDATION_LIMITS.nameMaxLength
      ) {
        return VALIDATION_MESSAGES.nameLength;
      }
      if (!NAME_PATTERN.test(trimmed)) {
        return VALIDATION_MESSAGES.nameFormat;
      }
      return '';
    }

    case 'email': {
      const trimmed = typeof value === 'string' ? value.trim() : '';
      if (!trimmed) {
        return VALIDATION_MESSAGES.emailRequired;
      }
      if (
        trimmed.length > VALIDATION_LIMITS.emailMaxLength ||
        !EMAIL_PATTERN.test(trimmed)
      ) {
        return VALIDATION_MESSAGES.emailInvalid;
      }
      return '';
    }

    case 'focus': {
      if (!value || !VALID_FOCUS_VALUES.has(value)) {
        return VALIDATION_MESSAGES.focusRequired;
      }
      return '';
    }

    case 'consent': {
      if (value !== true) {
        return VALIDATION_MESSAGES.consentRequired;
      }
      return '';
    }

    default:
      return '';
  }
}

/**
 * Validates every registration field and returns an errors map keyed by field name.
 *
 * @param {{ name: string, email: string, focus: string, consent: boolean }} values
 * @returns {{ name: string, email: string, focus: string, consent: string }}
 */
export function validateRegistrationForm(values) {
  return {
    name: validateField('name', values.name),
    email: validateField('email', values.email),
    focus: validateField('focus', values.focus),
    consent: validateField('consent', values.consent),
  };
}
