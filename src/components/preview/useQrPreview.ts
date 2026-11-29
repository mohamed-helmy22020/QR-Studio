import { useEffect, useMemo, useRef, useState } from 'react'
import QRCodeStyling from 'qr-code-styling'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { buildQROptions } from '../../lib/qr'
import type { QRConfig } from '../../types'
import { PREVIEW_SIZE } from './constants'

/** Owns the single QRCodeStyling instance and its debounced content. */
export function useQrPreview(config: QRConfig) {
  const containerRef = useRef<HTMLDivElement>(null)
  const qrRef = useRef<QRCodeStyling | null>(null)
  const qrContainerRef = useRef<HTMLElement | null>(null)
  const debouncedContent = useDebouncedValue(config.content, 300)
  const [error, setError] = useState<string | null>(null)

  // Excludes content so that typing does not re-render the QR code before the
  // debounce fires; only real style changes trigger an immediate redraw.
  const styleSignature = useMemo(
    () => JSON.stringify({ ...config, content: '' }),
    [config],
  )
  // Keep the latest config in a ref so the render effect can skip content-only
  // changes while still drawing with current styles.
  const configRef = useRef(config)
  useEffect(() => {
    configRef.current = config
  })

  useEffect(() => {
    const container = containerRef.current
    // The node unmounts while the preview is empty; drop the stale instance so
    // the next non-empty update draws into the freshly mounted node.
    if (!container) {
      qrRef.current = null
      qrContainerRef.current = null
      return
    }
    const current = configRef.current
    const content = debouncedContent

    if (!content.trim()) {
      container.replaceChildren()
      qrRef.current = null
      qrContainerRef.current = null
      setError(null)
      return
    }

    try {
      const options = buildQROptions(current, content, PREVIEW_SIZE)
      if (!qrRef.current || qrContainerRef.current !== container) {
        const qr = new QRCodeStyling(options)
        container.replaceChildren()
        qr.append(container)
        qrRef.current = qr
        qrContainerRef.current = container
      } else {
        qrRef.current.update(options)
      }
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setError(
        message.includes('overflow')
          ? 'This content is too long for a QR code. Shorten it or lower the error correction level.'
          : 'The QR code could not be rendered. Try different content or settings.',
      )
      container.replaceChildren()
      qrRef.current = null
      qrContainerRef.current = null
    }
  }, [styleSignature, debouncedContent])

  return { containerRef, debouncedContent, error }
}
