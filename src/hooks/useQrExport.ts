import { useState } from 'react'
import type { BusyAction } from '../components/OutputSection'
import { copyQrToClipboard, downloadQr } from '../lib/qr'
import type { QRConfig } from '../types'
import type { ShowToast } from './useToast'

/** PNG/SVG downloads and clipboard image, with busy and error state. */
export function useQrExport(config: QRConfig, showToast: ShowToast) {
  const [busy, setBusy] = useState<BusyAction>(null)
  const [exportError, setExportError] = useState<string | null>(null)

  const handleDownload = async (extension: 'png' | 'svg') => {
    if (!config.content.trim()) {
      setExportError('Add some content before downloading.')
      showToast('Nothing to export yet.', 'danger')
      return
    }
    setBusy(extension)
    setExportError(null)
    try {
      await downloadQr(config, config.content, extension)
      showToast(`Saved ${extension.toUpperCase()} file.`)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'The file could not be generated.'
      setExportError(message)
      showToast('Export failed. See the message under the buttons.', 'danger')
    } finally {
      setBusy(null)
    }
  }

  const handleCopyImage = async () => {
    if (!config.content.trim()) {
      setExportError('Add some content before copying.')
      showToast('Nothing to copy yet.', 'danger')
      return
    }
    setBusy('copy')
    setExportError(null)
    try {
      await copyQrToClipboard(config, config.content)
      showToast('QR image copied to the clipboard.')
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Copying the image failed.'
      setExportError(message)
      showToast('Copy failed.', 'danger')
    } finally {
      setBusy(null)
    }
  }

  return { busy, exportError, setExportError, handleDownload, handleCopyImage }
}
