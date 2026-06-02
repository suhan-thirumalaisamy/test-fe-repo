export const colors = {
  contact: {
    bg: 'var(--color-contact-bg)',
    form: {
      bg: 'var(--color-form-bg)',
      text: 'var(--color-form-text)',
      label: 'var(--color-form-label)',
      input: {
        bg: 'var(--color-form-input-bg)',
        border: 'var(--color-form-input-border)',
      },
      button: {
        bg: 'var(--color-form-button-bg)',
        text: 'var(--color-form-button-text)',
      },
    },
    recaptcha: {
      bg: 'var(--color-recaptcha-bg)',
      border: 'var(--color-recaptcha-border)',
      text: 'var(--color-recaptcha-text)',
    },
    support: {
      text: 'var(--color-support-text)',
    },
    community: {
      text: 'var(--color-community-text)',
      desc: 'var(--color-community-desc)',
    },
    section: {
      bg: 'var(--color-section-bg)',
      border: 'var(--color-section-border)',
    },
  },
} as const;

export const fonts = {
  sans: 'var(--font-family-sans)',
  serif: 'var(--font-family-serif)',
} as const;

export const radius = {
  sm: 'var(--radius-sm)',
  md: 'var(--radius-md)',
  lg: 'var(--radius-lg)',
} as const;
