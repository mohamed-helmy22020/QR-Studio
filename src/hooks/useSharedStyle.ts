import { useEffect, useRef, type Dispatch, type SetStateAction } from 'react'
import { decodeSharePayload, readShareHash } from '../lib/share'
import type { QRConfig } from '../types'
import type { ShowToast } from './useToast'

/** Applies a style-only share link once, then removes the hash from the URL. */
export function useSharedStyle(
  setConfig: Dispatch<SetStateAction<QRConfig>>,
  setExportError: (value: string | null) => void,
  showToast: ShowToast,
) {
  const shareHandled = useRef(false)

  useEffect(() => {
    if (shareHandled.current) return
    shareHandled.current = true

    const payload = readShareHash(window.location.hash)
    if (!payload) return

    const cleanUrl = `${window.location.pathname}${window.location.search}`
    decodeSharePayload(payload)
      .then((shared) => {
        setConfig((prev) => ({ ...prev, ...shared }))
        setExportError(null)
        showToast('Shared style loaded. Your content was kept.')
      })
      .catch((err) => {
        const message =
          err instanceof Error ? err.message : 'That share link could not be read.'
        showToast(message, 'danger')
      })
      .finally(() => {
        window.history.replaceState(null, '', cleanUrl)
      })
  }, [setConfig, setExportError, showToast])
}
