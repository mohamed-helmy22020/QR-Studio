import type { Preset } from '../../../types'
import { makeBrandLogo } from '../brandLogo'

const BRAND_LOGO = makeBrandLogo()

export const brandedPreset: Preset = {
  id: 'branded',
  name: 'Branded',
  description: 'Logo, label and rounded frame',
  patch: {
    fgColor: '#1e1b4b',
    bgColor: '#ffffff',
    transparentBg: false,
    gradientEnabled: false,
    dotStyle: 'classy-rounded',
    cornerSquareStyle: 'extra-rounded',
    cornerDotStyle: 'square',
    ecLevel: 'H',
    logo: { dataUrl: BRAND_LOGO, size: 24, margin: 6, hideDots: true },
    frame: {
      enabled: true,
      style: 'label-bottom',
      color: '#4f46e5',
      label: 'Scan me',
      labelColor: '#ffffff',
      labelFontSize: 24,
    },
  },
}
