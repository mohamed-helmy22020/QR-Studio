import { useState } from 'react'
import type { QRConfig } from '../types'
import { ConfigButtons } from './config/ConfigButtons'
import { useConfigCopy } from './config/useConfigCopy'
import { useConfigImport } from './config/useConfigImport'
import { Alert } from './ui'

interface ConfigToolsProps {
  onCopyConfig: () => Promise<void>
  onCopyShareLink: () => Promise<void>
  onLoadConfig: (config: QRConfig) => void
  onReset: () => void
}

export function ConfigTools({
  onCopyConfig,
  onCopyShareLink,
  onLoadConfig,
  onReset,
}: ConfigToolsProps) {
  const [error, setError] = useState<string | null>(null)
  const copy = useConfigCopy(onCopyConfig, onCopyShareLink, setError)
  const onImport = useConfigImport(onLoadConfig, setError)

  return (
    <div className="space-y-3">
      <ConfigButtons
        copying={copy.copying}
        sharing={copy.sharing}
        onCopyConfig={copy.copyConfig}
        onCopyShareLink={copy.copyShareLink}
        onImport={onImport}
        onReset={onReset}
      />
      {error ? <Alert tone="danger">{error}</Alert> : null}
      <p className="text-xs leading-5 text-muted">
        Config JSON includes everything, logos and content too. Share links are
        compressed into the URL and carry style settings only, so the
        recipient&apos;s content stays untouched. The logo is dropped if it
        would make the link too long.
      </p>
    </div>
  )
}
