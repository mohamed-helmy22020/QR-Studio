import type { QRConfig } from '../../types'

export function isFramed(config: QRConfig): boolean {
  return config.frame.enabled && config.frame.style !== 'none'
}

export function hasFrameLabel(config: QRConfig): boolean {
  const { frame } = config
  return (
    isFramed(config) &&
    (frame.style === 'label-bottom' || frame.style === 'label-top') &&
    frame.label.trim().length > 0
  )
}
