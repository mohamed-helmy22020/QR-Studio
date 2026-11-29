import { cx } from '../lib/cx'
import type { QRConfig } from '../types'
import { Icon } from './Icon'
import { PreviewEmpty } from './preview/PreviewEmpty'
import { PreviewFrame } from './preview/PreviewFrame'
import { PreviewWarnings } from './preview/PreviewWarnings'
import { isFramed } from './preview/state'
import { useQrPreview } from './preview/useQrPreview'

interface PreviewProps {
  config: QRConfig
}

export function Preview({ config }: PreviewProps) {
  const { containerRef, debouncedContent, error } = useQrPreview(config)
  const framed = isFramed(config)

  return (
    <section
      aria-labelledby="preview-heading"
      className="rounded-2xl border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-5"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2
            id="preview-heading"
            className="flex items-center gap-2 text-[15px] font-semibold text-ink"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span
                className={cx(
                  'absolute inline-flex h-full w-full rounded-full bg-success',
                  debouncedContent.trim() && 'animate-ping opacity-60',
                )}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Live preview
          </h2>
          <p className="mt-1 text-[13px] text-muted">
            {config.size}×{config.size}px · Error correction {config.ecLevel}
          </p>
        </div>
        <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted">
          {framed ? 'Framed' : 'Bare'}
        </span>
      </div>

      <div className="checkerboard flex items-center justify-center rounded-xl border border-line p-4 sm:p-5">
        {debouncedContent.trim() && !error ? (
          <div
            className="mx-auto w-full max-w-[320px]"
            style={{ containerType: 'inline-size' }}
          >
            <PreviewFrame
              config={config}
              qrNode={
                <div
                  ref={containerRef}
                  role="img"
                  aria-label="QR code preview"
                  className="qr-canvas"
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    overflow: 'hidden',
                    backgroundColor: config.transparentBg
                      ? 'transparent'
                      : config.bgColor,
                  }}
                />
              }
            />
          </div>
        ) : (
          <PreviewEmpty error={error} />
        )}
      </div>

      <PreviewWarnings config={config} error={error} />

      <p className="mt-4 flex items-center justify-center gap-1.5 border-t border-line pt-3 text-[11px] text-muted">
        <Icon name="check" className="h-3 w-3 text-success" />
        100% in your browser. Nothing is uploaded or tracked.
      </p>
    </section>
  )
}
