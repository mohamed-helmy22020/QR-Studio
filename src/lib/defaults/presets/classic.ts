import type { Preset } from '../../../types'

export const classicPreset: Preset = {
  id: 'classic',
  name: 'Classic',
  description: 'Black squares on white',
  patch: {
    fgColor: '#0f172a',
    bgColor: '#ffffff',
    transparentBg: false,
    gradientEnabled: false,
    dotStyle: 'square',
    cornerSquareStyle: 'square',
    cornerDotStyle: 'square',
    ecLevel: 'Q',
    frame: { enabled: false, style: 'none' },
    logo: { dataUrl: null },
  },
}
