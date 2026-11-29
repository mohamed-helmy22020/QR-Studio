import { serializeConfig } from '../lib/config'
import { buildShareLink } from '../lib/share'
import type { QRConfig } from '../types'
import type { ShowToast } from './useToast'

function requireClipboard(): Clipboard {
  if (!navigator.clipboard?.writeText) {
    throw new Error('Clipboard access is unavailable in this browser.')
  }
  return navigator.clipboard
}

/** Copies config JSON and style-only share links to the clipboard. */
export function useClipboardConfig(config: QRConfig, showToast: ShowToast) {
  const handleCopyConfig = async () => {
    const text = serializeConfig(config)
    await requireClipboard().writeText(text)
    showToast('Config JSON copied to the clipboard.')
  }

  const handleCopyShareLink = async () => {
    const clipboard = requireClipboard()
    const share = await buildShareLink(config)
    await clipboard.writeText(share.url)
    showToast(
      share.logoOmitted
        ? 'Share link copied without the logo (style settings only).'
        : 'Share link copied (style settings only).',
    )
  }

  return { handleCopyConfig, handleCopyShareLink }
}
