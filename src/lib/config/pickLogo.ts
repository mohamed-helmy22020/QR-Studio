import type { LogoConfig } from '../../types'
import { isRecord, numberInRange } from './guards'

/** Reads a logo config, allowing only inline image data URLs. */
export function pickLogo(raw: unknown, fallback: LogoConfig): LogoConfig {
  if (!isRecord(raw)) return fallback
  const dataUrl =
    typeof raw.dataUrl === 'string' &&
    /^data:image\/(png|jpe?g|svg\+xml|webp);base64,/i.test(raw.dataUrl)
      ? raw.dataUrl
      : typeof raw.dataUrl === 'string' &&
          /^data:image\/svg\+xml;charset=utf-8,/i.test(raw.dataUrl)
        ? raw.dataUrl
        : null
  return {
    dataUrl,
    size: numberInRange(raw.size, fallback.size, 10, 40),
    margin: numberInRange(raw.margin, fallback.margin, 0, 30),
    hideDots:
      typeof raw.hideDots === 'boolean' ? raw.hideDots : fallback.hideDots,
  }
}
