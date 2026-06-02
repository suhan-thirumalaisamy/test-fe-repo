export const colors = {
  surface: {
    page: 'var(--color-surface-page)',
    card: 'var(--color-surface-card)',
    overlay: 'var(--color-surface-overlay)',
  },
  brand: {
    primary: 'var(--color-brand-primary)',
    secondary: 'var(--color-brand-secondary)',
    accent: 'var(--color-brand-accent)',
  },
  text: {
    primary: 'var(--color-text-primary)',
    secondary: 'var(--color-text-secondary)',
    muted: 'var(--color-text-muted)',
    onBrand: 'var(--color-text-on-brand)',
    dark: 'var(--color-text-dark)',
  },
  border: {
    default: 'var(--color-border-default)',
    focus: 'var(--color-border-focus)',
  },
  semantic: {
    success: 'var(--color-semantic-success)',
    warning: 'var(--color-semantic-warning)',
    error: 'var(--color-semantic-error)',
    info: 'var(--color-semantic-info)',
  },
} as const;
