import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { Icon } from '../Icon'

type AlertTone = 'warning' | 'danger' | 'info'

const TONES: Record<AlertTone, string> = {
  warning: 'border-warning-line/60 bg-warning-soft text-warning',
  danger: 'border-danger/30 bg-danger-soft text-danger',
  info: 'border-brand/25 bg-brand-soft text-ink',
}

export function Alert({
  tone = 'warning',
  children,
  id,
}: {
  tone?: AlertTone
  children: ReactNode
  id?: string
}) {
  return (
    <div
      id={id}
      role={tone === 'info' ? 'status' : 'alert'}
      className={cx(
        'flex items-start gap-2 rounded-xl border px-3 py-2.5 text-xs leading-5',
        TONES[tone],
      )}
    >
      <Icon name="alert" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
