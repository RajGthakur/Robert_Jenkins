import React, { useCallback, useId, useMemo, useRef, useState } from 'react';
import {
  REGISTRATION_CONTENT,
  REGISTRATION_FIELDS,
} from '../../data/landingContent';
import {
  validateField,
  validateRegistrationForm,
} from '../../utils/validation';
import styles from './RegistrationForm.module.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  focus: '',
  consent: false,
};

const INITIAL_TOUCHED = {
  name: false,
  email: false,
  focus: false,
  consent: false,
};

const FIELD_ORDER = [...REGISTRATION_FIELDS.map((field) => field.name), 'consent'];

/**
 * Reusable wrapper rendering an accessible label, control slot, and inline error.
 */
function FormField({ inputId, label, errorId, errorText, showError, children }) {
  return (
    <div className={styles.fieldGroup}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      {children}
      {showError && (
        <p id={errorId} className={styles.errorText}>
          {errorText}
        </p>
      )}
    </div>
  );
}

/**
 * Controlled, accessible interest registration form connected to POST /api/register.
 * Validates on blur (after interaction), clears resolved errors on input, and routes
 * focus to the first invalid field on submit.
 */
function RegistrationForm() {
  const baseId = useId();
  const [formValues, setFormValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const fieldRefs = useRef({});

  // Store DOM element references by field name so failed submit can focus the first error
  const registerFieldRef = useCallback((fieldName) => (node) => {
    fieldRefs.current[fieldName] = node;
  }, []);

  // Recompute field errors only when formValues changes
  const errors = useMemo(
    () => validateRegistrationForm(formValues),
    [formValues],
  );

  const handleFieldChange = useCallback((event) => {
    const { name, type, value, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormValues((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    // Clear previous submission banner once the user edits any field
    setStatus((prev) => (
      prev.type !== 'idle' ? { type: 'idle', message: '' } : prev
    ));

    // Checkboxes and select menus commit on change; validate immediately on change
    if (type === 'checkbox' || event.target.tagName === 'SELECT') {
      setTouched((prev) => ({ ...prev, [name]: true }));
      return;
    }

    // While typing in text inputs, clear an existing error once valid without yelling prematurely
    if (!validateField(name, nextValue)) {
      setTouched((prev) => (prev[name] ? { ...prev, [name]: false } : prev));
    }
  }, []);

  const handleFieldBlur = useCallback((event) => {
    const { name } = event.target;
    setTouched((prev) => (prev[name] ? prev : { ...prev, [name]: true }));
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      const currentErrors = validateRegistrationForm(formValues);
      const firstInvalidField = FIELD_ORDER.find((field) => currentErrors[field]);

      if (firstInvalidField) {
        setTouched({
          name: true,
          email: true,
          focus: true,
          consent: true,
        });
        setStatus({
          type: 'error',
          message: REGISTRATION_CONTENT.validationSummaryMessage,
        });
        fieldRefs.current[firstInvalidField]?.focus();
        return;
      }

      setStatus({ type: 'submitting', message: '' });

      try {
        const response = await fetch(REGISTRATION_CONTENT.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formValues.name.trim(),
            email: formValues.email.trim(),
            focus: formValues.focus,
            consent: formValues.consent,
          }),
        });

        let payload = null;
        try {
          payload = await response.json();
        } catch {
          payload = null;
        }

        if (!response.ok || !payload?.ok) {
          const fallbackMessage =
            response.status >= 500 || !payload
              ? REGISTRATION_CONTENT.serviceUnavailableError
              : REGISTRATION_CONTENT.genericSubmitError;
          setStatus({
            type: 'error',
            message: payload?.message || fallbackMessage,
          });
          return;
        }

        setStatus({
          type: 'success',
          message: payload.message || REGISTRATION_CONTENT.successFallbackMessage,
        });
        setFormValues(INITIAL_VALUES);
        setTouched(INITIAL_TOUCHED);
      } catch {
        // Retain all formValues on network failure so the user does not lose input
        setStatus({
          type: 'error',
          message: REGISTRATION_CONTENT.networkErrorMessage,
        });
      }
    },
    [formValues],
  );

  const isSubmitting = status.type === 'submitting';

  const getFieldMeta = (fieldName) => {
    const showError = Boolean(touched[fieldName] && errors[fieldName]);
    const inputId = `${baseId}-${fieldName}`;
    const errorId = `${baseId}-${fieldName}-error`;
    return {
      showError,
      inputId,
      errorId,
      errorText: errors[fieldName],
    };
  };

  const consentMeta = getFieldMeta('consent');

  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className={styles.section}
    >
      <div className="container">
        <h2 id="register-heading" className={styles.heading}>
          {REGISTRATION_CONTENT.heading}
        </h2>
        <p className={styles.description}>{REGISTRATION_CONTENT.description}</p>

        <form
          noValidate
          onSubmit={handleSubmit}
          aria-labelledby="register-heading"
          className={styles.form}
        >
          <div className={styles.fieldsGrid}>
            {REGISTRATION_FIELDS.map((field) => {
              const meta = getFieldMeta(field.name);
              const sharedProps = {
                ref: registerFieldRef(field.name),
                id: meta.inputId,
                name: field.name,
                required: field.required,
                value: formValues[field.name],
                onChange: handleFieldChange,
                onBlur: handleFieldBlur,
                'aria-invalid': meta.showError ? 'true' : 'false',
                'aria-describedby': meta.showError ? meta.errorId : undefined,
              };

              return (
                <FormField
                  key={field.name}
                  inputId={meta.inputId}
                  label={field.label}
                  errorId={meta.errorId}
                  errorText={meta.errorText}
                  showError={meta.showError}
                >
                  {field.type === 'select' ? (
                    <select
                      {...sharedProps}
                      className={`${styles.control} ${styles.select} ${
                        !formValues[field.name] ? styles.selectPlaceholder : ''
                      } ${meta.showError ? styles.controlInvalid : ''}`}
                    >
                      <option value="" disabled>
                        {field.placeholder}
                      </option>
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      {...sharedProps}
                      type={field.type}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      autoCorrect={field.autoCorrect}
                      autoCapitalize={field.autoCapitalize}
                      spellCheck={field.spellCheck}
                      minLength={field.minLength}
                      maxLength={field.maxLength}
                      className={`${styles.control} ${
                        meta.showError ? styles.controlInvalid : ''
                      }`}
                    />
                  )}
                </FormField>
              );
            })}
          </div>

          <div className={styles.consentBlock}>
            <div className={styles.checkboxRow}>
              <input
                ref={registerFieldRef('consent')}
                id={consentMeta.inputId}
                name="consent"
                type="checkbox"
                required
                checked={formValues.consent}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
                aria-invalid={consentMeta.showError ? 'true' : 'false'}
                aria-describedby={
                  consentMeta.showError ? consentMeta.errorId : undefined
                }
                className={styles.checkbox}
              />
              <label htmlFor={consentMeta.inputId} className={styles.checkboxLabel}>
                {REGISTRATION_CONTENT.consentLabel}
              </label>
            </div>
            {consentMeta.showError && (
              <p id={consentMeta.errorId} className={styles.errorText}>
                {consentMeta.errorText}
              </p>
            )}
          </div>

          {status.type === 'success' && (
            <div role="status" aria-live="polite" className={styles.statusSuccess}>
              {status.message}
            </div>
          )}

          {status.type === 'error' && (
            <div role="alert" className={styles.statusError}>
              {status.message}
            </div>
          )}

          <div className={styles.actions}>
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitButton}
            >
              {isSubmitting
                ? REGISTRATION_CONTENT.submittingLabel
                : REGISTRATION_CONTENT.submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default RegistrationForm;
