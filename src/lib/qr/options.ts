import type {
  CornerDotType,
  CornerSquareType,
  DotType,
  ErrorCorrectionLevel,
  Options,
} from 'qr-code-styling'
import type { QRConfig } from '../../types'
import { BASE_SIZE } from './geometry'

/**
 * Builds the qr-code-styling options for a given content string and pixel size.
 * Note: the library's `margin` and `imageOptions.margin` are raw pixels, so we
 * scale them from the 512px baseline to keep exports visually consistent.
 */
export function buildQROptions(
  config: QRConfig,
  data: string,
  qrSize: number,
  renderType: 'canvas' | 'svg' = 'canvas',
): Options {
  const scale = qrSize / BASE_SIZE

  const gradient = config.gradientEnabled
    ? {
        type: 'linear' as const,
        rotation: (config.gradientAngle * Math.PI) / 180,
        colorStops: [
          { offset: 0, color: config.gradientFrom },
          { offset: 1, color: config.gradientTo },
        ],
      }
    : undefined

  return {
    type: renderType,
    shape: 'square',
    width: qrSize,
    height: qrSize,
    data,
    margin: Math.round(config.margin * scale),
    qrOptions: {
      errorCorrectionLevel: config.ecLevel as ErrorCorrectionLevel,
    },
    image: config.logo.dataUrl ?? undefined,
    imageOptions: {
      imageSize: config.logo.size / 100,
      margin: Math.round(config.logo.margin * scale),
      hideBackgroundDots: config.logo.hideDots,
      saveAsBlob: true,
    },
    dotsOptions: {
      type: config.dotStyle as DotType,
      color: config.fgColor,
      gradient,
      roundSize: true,
    },
    cornersSquareOptions: {
      type: config.cornerSquareStyle as CornerSquareType,
      color: config.fgColor,
      gradient,
    },
    cornersDotOptions: {
      type: config.cornerDotStyle as CornerDotType,
      color: config.fgColor,
      gradient,
    },
    backgroundOptions: {
      color: config.transparentBg ? 'transparent' : config.bgColor,
    },
  }
}
