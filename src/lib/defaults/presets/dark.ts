import type { Preset } from '../../../types'

export const darkPreset: Preset = {
  id: 'dark',
  name: 'Dark mode',
  description: 'Light dots on dark ink',
  patch: {
    fgColor: '#f8fafc',
    bgColor: '#0f172a',
    transparentBg: false,
    gradientEnabled: false,
    dotStyle: 'rounded',
    cornerSquareStyle: 'extra-rounded',
    cornerDotStyle: 'dot',
    ecLevel: 'Q',
    frame: { enabled: false, style: 'none' },
    logo: { dataUrl: null },
  },
}
