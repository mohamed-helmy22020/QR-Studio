import { MAX_CONTENT_LENGTH } from '../../lib/content'

/** Explains update timing and shows the remaining character budget. */
export function ContentMeta({
  content,
  generated,
}: {
  content: string
  generated: boolean
}) {
  return (
    <div
      id="qr-content-meta"
      className="flex items-center justify-between gap-3 text-xs text-muted"
    >
      <span>
        {generated
          ? 'Generated from the form. Choose Text to edit it by hand.'
          : 'Updates 300ms after you stop typing.'}
      </span>
      <span
        className={
          content.length > MAX_CONTENT_LENGTH * 0.9
            ? 'font-medium text-warning'
            : ''
        }
      >
        {content.length.toLocaleString()} / {MAX_CONTENT_LENGTH.toLocaleString()}
      </span>
    </div>
  )
}
