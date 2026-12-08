/**
 * Centralized content, validation constraints, and form field definitions
 * for Robert Jenkins Growth Studio. Keeping all copy and limits here avoids
 * hardcoded magic numbers or duplicated UI strings across components.
 */

export const BRAND_INFO = {
  name: 'Robert Jenkins',
  subtitle: 'GROWTH STUDIO',
  logoSrc: '/brand/logo.svg',
  footerText: 'Robert Jenkins Growth Studio | Growth with clarity',
};

export const NAV_LINKS = [
  { id: 'approach', label: 'Approach', href: '#approach', isCta: false },
  { id: 'audience', label: 'Audience', href: '#audience', isCta: false },
  { id: 'register', label: 'Register interest', href: '#register', isCta: true },
];

export const HERO_CONTENT = {
  eyebrow: 'STRATEGY / CLARITY / ACTION',
  heading: 'Build growth with clear direction.',
  description:
    'Practical planning, focused experiments and a roadmap your team can act on.',
  ctaLabel: 'Register interest',
  ctaHref: '#register',
  illustrationSrc: '/brand/growth.svg',
  illustrationAlt: 'Illustration of a rising bar chart and completed checklist.',
};

export const APPROACH_CONTENT = {
  heading: 'A simple path forward',
  steps: [
    {
      number: '01',
      title: 'Discover',
      description: 'Identify your priorities and current obstacles.',
    },
    {
      number: '02',
      title: 'Plan',
      description: 'Turn insights into a focused 90-day roadmap.',
    },
    {
      number: '03',
      title: 'Improve',
      description: 'Review progress and refine the next steps.',
    },
  ],
};

export const AUDIENCE_CONTENT = {
  heading: 'Who it is for',
  description:
    'For founders, independent professionals and small teams ready to make their next move.',
};

export const GROWTH_FOCUS_OPTIONS = [
  { value: 'Strategy', label: 'Strategy' },
  { value: 'Customer acquisition', label: 'Customer acquisition' },
  { value: 'Operations', label: 'Operations' },
];

export const VALIDATION_LIMITS = {
  nameMinLength: 2,
  nameMaxLength: 100,
  emailMaxLength: 254,
};

export const REGISTRATION_FIELDS = [
  {
    name: 'name',
    label: 'Full name',
    type: 'text',
    placeholder: 'Alex Morgan',
    autoComplete: 'name',
    required: true,
    minLength: VALIDATION_LIMITS.nameMinLength,
    maxLength: VALIDATION_LIMITS.nameMaxLength,
  },
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    placeholder: 'alex@example.com',
    autoComplete: 'email',
    autoCorrect: 'off',
    autoCapitalize: 'none',
    spellCheck: false,
    required: true,
    maxLength: VALIDATION_LIMITS.emailMaxLength,
  },
  {
    name: 'focus',
    label: 'Growth focus',
    type: 'select',
    placeholder: 'Select a focus',
    required: true,
    options: GROWTH_FOCUS_OPTIONS,
  },
];

export const REGISTRATION_CONTENT = {
  endpoint: '/api/register',
  heading: 'Register your interest',
  description: 'Share your details to request an introductory conversation.',
  consentLabel: 'I agree to be contacted about my request.',
  submitLabel: 'Submit interest',
  submittingLabel: 'Submitting...',
  successFallbackMessage: 'Sample registration received.',
  validationSummaryMessage: 'Please review the highlighted fields and try again.',
  genericSubmitError:
    'Unable to submit your request right now. Please check your details and try again.',
  serviceUnavailableError:
    'Registration service is currently unavailable. Please try again shortly—your inputs have been preserved.',
  networkErrorMessage:
    'Network error: could not reach the registration service. Your inputs have been preserved.',
};

export const VALIDATION_MESSAGES = {
  nameRequired: 'Please enter your full name.',
  nameLength: `Full name must be between ${VALIDATION_LIMITS.nameMinLength} and ${VALIDATION_LIMITS.nameMaxLength} characters.`,
  nameFormat: 'Full name can only contain letters, spaces, hyphens, apostrophes, and periods.',
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address (for example, alex@example.com).',
  focusRequired: 'Please select a growth focus.',
  consentRequired: 'Please confirm your consent to be contacted.',
};
