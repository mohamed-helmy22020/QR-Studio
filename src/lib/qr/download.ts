import type { QRConfig } from '../../types'
import { renderPng } from './renderPng'
import { renderSvg } from './renderSvg'

/** Picks the requested renderer for the full output size. */
export function exportBlob(
  config: QRConfig,
  data: string,
  extension: 'png' | 'svg',
): Promise<Blob> {
  const size = config.size
  return extension === 'png'
    ? renderPng(config, data, size)
    : renderSvg(config, data, size)
}

/** Converts the filename field into a safe, extension-less base name. */
export function sanitizeFilename(name: string): string {
  const cleaned = name
    .trim()
    .replace(/\.(png|svg|jpe?g|webp)$/i, '')
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return cleaned || 'qr-code'
}

/** Generates the file and triggers a browser download. */
export async function downloadQr(
  config: QRConfig,
  data: string,
  extension: 'png' | 'svg',
): Promise<void> {
  const blob = await exportBlob(config, data, extension)
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${sanitizeFilename(config.filename)}.${extension}`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  // Revoke after the click has been handled by the browser.
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
