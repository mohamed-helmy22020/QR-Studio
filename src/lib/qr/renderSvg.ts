import type { QRConfig } from '../../types'
import { getQrBlob } from './blob'
import { computeFrameLayout, frameFontSize } from './geometry'
import { escapeXml, sanitizeColor } from './sanitize'

/**
 * Builds the final SVG. The QR artwork is generated as an SVG by the library and
 * nested inside an outer SVG that supplies the frame and label. Text stays as
 * real text, so the file is crisp at any scale.
 */
export async function renderSvg(
  config: QRConfig,
  data: string,
  size: number,
): Promise<Blob> {
  const layout = computeFrameLayout(config, size)
  const qrBlob = await getQrBlob(config, data, layout.qrSize, 'svg')
  const qrSvgText = await qrBlob.text()

  const parsed = new DOMParser().parseFromString(qrSvgText, 'image/svg+xml')
  const qrElement = parsed.documentElement
  if (!qrElement || qrElement.nodeName.toLowerCase() !== 'svg') {
    throw new Error('The QR artwork could not be serialized to SVG.')
  }
  qrElement.setAttribute('x', String(layout.qrX))
  qrElement.setAttribute('y', String(layout.qrY))
  qrElement.setAttribute('width', String(layout.qrSize))
  qrElement.setAttribute('height', String(layout.qrSize))
  const nestedQr = new XMLSerializer().serializeToString(qrElement)

  const frame = buildFrameMarkup(config, layout, size)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${frame}${nestedQr}</svg>`
  return new Blob([svg], { type: 'image/svg+xml' })
}

/** Serializes the frame border and label as SVG elements. */
function buildFrameMarkup(
  config: QRConfig,
  layout: ReturnType<typeof computeFrameLayout>,
  size: number,
): string {
  if (!layout.framed) return ''

  let frame = ''
  if (layout.style === 'bordered') {
    const offset = layout.border / 2
    frame += `<rect x="${offset}" y="${offset}" width="${size - layout.border}" height="${size - layout.border}" rx="${layout.radius}" fill="none" stroke="${escapeXml(sanitizeColor(config.frame.color))}" stroke-width="${layout.border}"/>`
  } else {
    frame += `<rect width="${size}" height="${size}" rx="${layout.radius}" fill="${escapeXml(sanitizeColor(config.frame.color))}"/>`
  }

  if (layout.hasLabel) {
    frame += `<text x="${size / 2}" y="${layout.labelY}" text-anchor="middle" dominant-baseline="central" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="${frameFontSize(config, layout)}" font-weight="600" fill="${escapeXml(sanitizeColor(config.frame.labelColor))}">${escapeXml(config.frame.label.trim())}</text>`
  }
  return frame
}
