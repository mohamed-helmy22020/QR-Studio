import { useId } from 'react'
import { cx } from '../../lib/cx'
import { Icon, type IconName } from '../Icon'
import type { ButtonVariant } from './buttonStyles'
import { FILE_BUTTON_VARIANTS } from './buttonStyles'

/** Hidden file input + trigger used by logo upload and config import. */
export function FileButton({
  accept,
  label,
  icon = 'upload',
  onFile,
  variant = 'secondary',
  className,
}: {
  accept: string
  label: string
  icon?: IconName
  onFile: (file: File) => void
  variant?: ButtonVariant
  className?: string
}) {
  const inputId = useId()
  return (
    <>
      <input
        id={inputId}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0]
          if (file) onFile(file)
          // Reset so selecting the same file again still fires onChange.
          event.target.value = ''
        }}
      />
      <label
        htmlFor={inputId}
        className={cx(
          'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition',
          FILE_BUTTON_VARIANTS[variant === 'primary' ? 'primary' : 'secondary'],
          className,
        )}
      >
        <Icon name={icon} />
        {label}
      </label>
    </>
  )
}
