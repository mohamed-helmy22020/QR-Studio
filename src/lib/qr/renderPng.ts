import type { QRConfig } from '../../types'
import { getQrBlob, loadImage } from './blob'
import { computeFrameLayout, frameFontSize } from './geometry'
import { sanitizeColor } from './sanitize'

/** Rounded-rectangle path, avoiding reliance on ctx.roundRect for older Safari. */
function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.max(0, Math.min(r, Math.min(w, h) / 2))
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

/**
 * Renders the final PNG, including the decorative frame and label, by drawing
 * the QR artwork onto a canvas at the requested size.
 */
export async function renderPng(
  config: QRConfig,
  data: string,
  size: number,
): Promise<Blob> {
  const layout = computeFrameLayout(config, size)
  const qrBlob = await getQrBlob(config, data, layout.qrSize, 'png')
  const qrImage = await loadImage(qrBlob)

  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not available in this browser.')

  const frameColor = sanitizeColor(config.frame.color)

  if (layout.framed) {
    if (layout.style !== 'bordered') {
      ctx.fillStyle = frameColor
      roundedRectPath(ctx, 0, 0, size, size, layout.radius)
      ctx.fill()
    }

    ctx.drawImage(qrImage, layout.qrX, layout.qrY, layout.qrSize, layout.qrSize)

    if (layout.style === 'bordered' && layout.border > 0) {
      ctx.lineWidth = layout.border
      ctx.strokeStyle = frameColor
      const offset = layout.border / 2
      roundedRectPath(
        ctx,
        offset,
        offset,
        size - layout.border,
        size - layout.border,
        layout.radius,
      )
      ctx.stroke()
    }

    if (layout.hasLabel) {
      ctx.fillStyle = sanitizeColor(config.frame.labelColor)
      ctx.font = `600 ${frameFontSize(config, layout)}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(config.frame.label.trim(), size / 2, layout.labelY)
    }
  } else {
    ctx.drawImage(qrImage, 0, 0, size, size)
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('PNG export failed.'))
    }, 'image/png')
  })
}
