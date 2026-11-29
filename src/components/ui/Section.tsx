import type { ReactNode } from 'react'

/** Labelled settings card used by every section of the form. */
export function Section({
  id,
  title,
  description,
  children,
  action,
}: {
  id: string
  title: string
  description?: string
  children: ReactNode
  action?: ReactNode
}) {
  const headingId = `${id}-heading`
  return (
    <section
      aria-labelledby={headingId}
      className="rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2
            id={headingId}
            className="text-[15px] font-semibold tracking-[-0.01em] text-ink"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-[13px] leading-5 text-muted">{description}</p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  )
}
