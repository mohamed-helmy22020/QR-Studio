import { Button, FileButton } from '../ui'

interface ConfigButtonsProps {
  copying: boolean
  sharing: boolean
  onCopyConfig: () => void
  onCopyShareLink: () => void
  onImport: (file: File) => void
  onReset: () => void
}

/** Copy/load/reset action row. Error and busy handling live in the hooks. */
export function ConfigButtons({
  copying,
  sharing,
  onCopyConfig,
  onCopyShareLink,
  onImport,
  onReset,
}: ConfigButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="ghost" icon="json" loading={copying} onClick={onCopyConfig}>
        Copy config
      </Button>
      <Button
        variant="ghost"
        icon="link"
        loading={sharing}
        onClick={onCopyShareLink}
      >
        Copy share link
      </Button>
      <FileButton
        variant="secondary"
        icon="upload"
        accept="application/json,.json"
        label="Load config"
        onFile={onImport}
        className="px-3 py-2 text-xs"
      />
      <Button variant="ghost" icon="reset" onClick={onReset}>
        Reset all
      </Button>
    </div>
  )
}
