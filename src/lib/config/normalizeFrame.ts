import type { QRConfig } from '../../types'
import { FRAME_STYLES } from './allowed'
import { hexColor, isRecord, numberInRange, oneOf } from './guards'

/** Validates the frame block, falling back field by field. */
export function normalizeFrame(
  raw: unknown,
  fallback: QRConfig['frame'],
): QRConfig['frame'] {
  const frame = isRecord(raw) ? raw : {}
  return {
    enabled:
      typeof frame.enabled === 'boolean' ? frame.enabled : fallback.enabled,
    style: oneOf(frame.style, FRAME_STYLES, fallback.style),
    color: hexColor(frame.color, fallback.color),
    label:
      typeof frame.label === 'string'
        ? frame.label.slice(0, 40)
        : fallback.label,
    labelColor: hexColor(frame.labelColor, fallback.labelColor),
    labelFontSize: numberInRange(
      frame.labelFontSize,
      fallback.labelFontSize,
      10,
      48,
    ),
  }
}
