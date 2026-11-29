import type { QRConfig } from '../types'
import { ConfigTools } from './ConfigTools'
import { ExportButtons } from './output/ExportButtons'
import { OutputControls } from './output/OutputControls'
import type { BusyAction } from './output/types'
import { Alert, Section } from './ui'

interface OutputSectionProps {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
  busy: BusyAction
  error: string | null
  onDownload: (extension: 'png' | 'svg') => void
  onCopyImage: () => void
  onCopyConfig: () => Promise<void>
  onCopyShareLink: () => Promise<void>
  onLoadConfig: (config: QRConfig) => void
  onReset: () => void
}

export function OutputSection({
  config,
  update,
  busy,
  error,
  onDownload,
  onCopyImage,
  onCopyConfig,
  onCopyShareLink,
  onLoadConfig,
  onReset,
}: OutputSectionProps) {
  return (
    <Section
      id="output"
      title="Output"
      description="Export a print-ready file, or copy the image straight to your clipboard."
    >
      <OutputControls config={config} update={update} />
      <ExportButtons
        busy={busy}
        onDownload={onDownload}
        onCopyImage={onCopyImage}
      />
      {error ? <Alert tone="danger">{error}</Alert> : null}
      <div className="border-t border-line pt-4">
        <ConfigTools
          onCopyConfig={onCopyConfig}
          onCopyShareLink={onCopyShareLink}
          onLoadConfig={onLoadConfig}
          onReset={onReset}
        />
      </div>
    </Section>
  )
}

export type { BusyAction } from './output/types'
