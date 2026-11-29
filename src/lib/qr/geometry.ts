import type { FrameStyle, QRConfig } from '../../types'

/** Reference size that slider values (margin, label size) are expressed in. */
export const BASE_SIZE = 512

export interface FrameLayout {
  framed: boolean
  style: FrameStyle
  size: number
  /** Side length of the QR code itself, inside the frame. */
  qrSize: number
  qrX: number
  qrY: number
  pad: number
  border: number
  radius: number
  labelHeight: number
  labelTop: boolean
  /** Vertical center of the label text. */
  labelY: number
  /** Whether the style renders a label at all. */
  hasLabel: boolean
}

export function hasVisibleLabel(config: QRConfig): boolean {
  const { frame } = config
  return (
    frame.enabled &&
    (frame.style === 'label-bottom' || frame.style === 'label-top') &&
    frame.label.trim().length > 0
  )
}

/** Font size for a frame label, capped so it always fits the label band. */
export function frameFontSize(config: QRConfig, layout: FrameLayout): number {
  const scaled = config.frame.labelFontSize * (layout.size / BASE_SIZE)
  const max = layout.labelHeight * 0.72
  return Math.max(6, Math.min(Math.round(scaled), Math.round(max)))
}

/**
 * Computes the geometry of the optional decorative frame in output pixels.
 * All padding/label sizes are proportional to the requested image size so the
 * on-screen preview and the PNG/SVG export line up closely.
 *
 * The requested "Size" is the final image size. With a frame enabled, the QR
 * code is inset to leave room for the decorative border and label.
 */
export function computeFrameLayout(config: QRConfig, size: number): FrameLayout {
  const framed = config.frame.enabled && config.frame.style !== 'none'
  if (!framed) {
    return {
      framed: false,
      style: 'none',
      size,
      qrSize: size,
      qrX: 0,
      qrY: 0,
      pad: 0,
      border: 0,
      radius: 0,
      labelHeight: 0,
      labelTop: false,
      labelY: 0,
      hasLabel: false,
    }
  }

  const style = config.frame.style
  const hasLabel = hasVisibleLabel(config)
  const pad = Math.round(size * 0.05)
  const border = style === 'bordered' ? Math.max(2, Math.round(size * 0.018)) : 0
  const labelHeight = hasLabel ? Math.round(size * 0.14) : 0
  const inset = pad + border
  const qrSize = size - inset * 2 - labelHeight
  const labelTop = style === 'label-top'
  const qrY = inset + (labelTop ? labelHeight : 0)
  const labelY = labelTop
    ? inset + labelHeight / 2
    : size - inset - labelHeight / 2

  return {
    framed: true,
    style,
    size,
    qrSize,
    qrX: Math.round((size - qrSize) / 2),
    qrY: Math.round(qrY),
    pad,
    border,
    radius:
      style === 'bordered'
        ? Math.round(size * 0.04)
        : Math.round(size * 0.06),
    labelHeight,
    labelTop,
    labelY,
    hasLabel,
  }
}
