import type { QRConfig } from '../../types'
import { encodeConfig } from './codec'
import { MAX_SHARE_URL_LENGTH, SHARE_PREFIX } from './constants'
import type { ShareConfig, ShareLink } from './types'

/** Drops content and template so a shared URL cannot leak the payload. */
export function toShareConfig(config: QRConfig): ShareConfig {
  return {
    fgColor: config.fgColor,
    bgColor: config.bgColor,
    transparentBg: config.transparentBg,
    gradientEnabled: config.gradientEnabled,
    gradientFrom: config.gradientFrom,
    gradientTo: config.gradientTo,
    gradientAngle: config.gradientAngle,
    dotStyle: config.dotStyle,
    cornerSquareStyle: config.cornerSquareStyle,
    cornerDotStyle: config.cornerDotStyle,
    logo: config.logo,
    frame: config.frame,
    size: config.size,
    ecLevel: config.ecLevel,
    margin: config.margin,
    filename: config.filename,
  }
}

function buildUrl(payload: string): string {
  const url = new URL(window.location.href)
  url.hash = `${SHARE_PREFIX.slice(1)}${payload}`
  return url.toString()
}

/**
 * Compresses the shareable parts of the config into a URL hash. The QR content
 * and template are deliberately excluded. If the full config (including a logo
 * data URL) would make the link unwieldy, the logo is dropped and the caller is
 * told so the UI can explain what happened.
 */
export async function buildShareLink(config: QRConfig): Promise<ShareLink> {
  const share = toShareConfig(config)
  const fullUrl = buildUrl(await encodeConfig(JSON.stringify(share)))
  if (fullUrl.length <= MAX_SHARE_URL_LENGTH) {
    return { url: fullUrl, logoOmitted: false }
  }

  if (share.logo.dataUrl) {
    const withoutLogo: ShareConfig = {
      ...share,
      logo: { ...share.logo, dataUrl: null },
    }
    const compactUrl = buildUrl(await encodeConfig(JSON.stringify(withoutLogo)))
    if (compactUrl.length <= MAX_SHARE_URL_LENGTH) {
      return { url: compactUrl, logoOmitted: true }
    }
  }

  throw new Error(
    'This config is too large to fit in a share link. Use Copy config instead.',
  )
}
