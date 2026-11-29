import type { LogoConfig } from '../../types'
import { Button } from '../ui'

/** Thumbnail, summary and clear action for an attached logo. */
export function LogoPreview({
  logo,
  onClear,
}: {
  logo: LogoConfig
  onClear: () => void
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-3">
      <div className="checkerboard flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg">
        <img
          src={logo.dataUrl ?? undefined}
          alt="Current logo"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink">Logo added</p>
        <p className="text-xs text-muted">
          {logo.size}% of the QR width, {logo.margin}px padding
        </p>
      </div>
      <Button variant="danger" icon="trash" onClick={onClear}>
        Clear
      </Button>
    </div>
  )
}
