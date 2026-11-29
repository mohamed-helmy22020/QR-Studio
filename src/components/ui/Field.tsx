import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { fieldLabelClass } from './styles'

/** Label + control + optional hint, with the label wired to htmlFor. */
export function Field({
  label,
  htmlFor,
  hint,
  children,
  className,
}: {
  label: string
  htmlFor?: string
  hint?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cx('space-y-2', className)}>
      <label htmlFor={htmlFor} className={fieldLabelClass}>
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs leading-5 text-muted">{hint}</p> : null}
    </div>
  )
}
