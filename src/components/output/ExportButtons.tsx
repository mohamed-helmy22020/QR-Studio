import { Button } from '../ui'
import type { BusyAction } from './types'

/** PNG/SVG downloads and the clipboard image action. */
export function ExportButtons({
  busy,
  onDownload,
  onCopyImage,
}: {
  busy: BusyAction
  onDownload: (extension: 'png' | 'svg') => void
  onCopyImage: () => void
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <Button
        variant="primary"
        icon="download"
        loading={busy === 'png'}
        onClick={() => onDownload('png')}
        className="w-full"
      >
        {busy === 'png' ? 'Downloading…' : 'Download PNG'}
      </Button>
      <Button
        variant="secondary"
        icon="download"
        loading={busy === 'svg'}
        onClick={() => onDownload('svg')}
        className="w-full"
      >
        {busy === 'svg' ? 'Downloading…' : 'Download SVG'}
      </Button>
      <Button
        variant="secondary"
        icon="copy"
        loading={busy === 'copy'}
        onClick={onCopyImage}
        className="w-full sm:col-span-2"
      >
        {busy === 'copy' ? 'Copying…' : 'Copy image to clipboard'}
      </Button>
    </div>
  )
}
