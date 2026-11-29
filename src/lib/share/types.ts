import type { QRConfig } from '../../types'

/**
 * Share links carry styling and output settings only. The QR payload and its
 * template stay with the recipient, so links never expose Wi-Fi passwords,
 * vCard details, or other content in a URL.
 */
export type ShareConfig = Omit<QRConfig, 'content' | 'template'>

export interface ShareLink {
  url: string
  /** True when the logo was dropped so the link stays a practical length. */
  logoOmitted: boolean
}
