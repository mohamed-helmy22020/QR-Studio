export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-brand text-brand-fg hover:bg-brand-hover shadow-sm',
  secondary:
    'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-2',
  ghost:
    'border-transparent bg-transparent text-muted hover:bg-surface-2 hover:text-ink',
  danger:
    'border-line bg-surface text-danger hover:border-danger/40 hover:bg-danger-soft',
}

/** FileButton accepts only the two filled button styles. */
export const FILE_BUTTON_VARIANTS = {
  primary: BUTTON_VARIANTS.primary,
  secondary: BUTTON_VARIANTS.secondary,
}
