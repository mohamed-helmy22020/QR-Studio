import type { Preset } from '../../../types'

export const minimalPreset: Preset = {
  id: 'minimal',
  name: 'Minimal',
  description: 'Soft dots, lots of air',
  patch: {
    fgColor: '#334155',
    bgColor: '#ffffff',
    transparentBg: false,
    gradientEnabled: false,
    dotStyle: 'dots',
    cornerSquareStyle: 'dot',
    cornerDotStyle: 'dot',
    margin: 36,
    ecLevel: 'Q',
    frame: { enabled: false, style: 'none' },
    logo: { dataUrl: null },
  },
}
