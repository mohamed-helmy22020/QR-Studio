import type { QRConfig } from '../../types'
import { renderPng } from './renderPng'

/**
 * Copies a PNG of the QR to the clipboard. Requires a secure context
 * (https or localhost) and browser support for clipboard images.
 */
export async function copyQrToClipboard(
  config: QRConfig,
  data: string,
): Promise<void> {
  if (typeof ClipboardItem === 'undefined' || !navigator.clipboard?.write) {
    throw new Error(
      'Copying images is not supported in this browser. Use Download PNG instead.',
    )
  }
  const blob = await renderPng(config, data, config.size)
  const write = navigator.clipboard.write([
    new ClipboardItem({ 'image/png': blob }),
  ])
  // Some browsers keep the permission promise pending forever when the tab is
  // not focused, which would leave the UI stuck on "Copying…".
  let timer: number | undefined
  try {
    await Promise.race([
      write,
      new Promise<never>((_, reject) => {
        timer = window.setTimeout(
          () =>
            reject(
              new Error(
                'The browser did not grant clipboard access. Use Download PNG instead.',
              ),
            ),
          15000,
        )
      }),
    ])
  } finally {
    window.clearTimeout(timer)
    // A late rejection must not surface as an unhandled promise rejection.
    write.catch(() => {})
  }
}
