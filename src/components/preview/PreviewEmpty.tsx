import { Icon } from '../Icon'

/** Placeholder shown while there is no content or the QR cannot be rendered. */
export function PreviewEmpty({ error }: { error: string | null }) {
  return (
    <div className="flex min-h-[240px] w-full flex-col items-center justify-center gap-3 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-muted">
        <Icon name="qr" className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm font-medium text-ink">
          {error ? 'Preview unavailable' : 'Your QR code appears here'}
        </p>
        <p className="mx-auto mt-1 max-w-[260px] text-xs leading-5 text-muted">
          {error
            ? 'Fix the issue below and the preview will return.'
            : 'Add some content on the left to get started.'}
        </p>
      </div>
    </div>
  )
}
