import type { Preset } from '../../../types'

export const neonPreset: Preset = {
  id: 'neon',
  name: 'Neon',
  description: 'Gradient dots on midnight',
  patch: {
    fgColor: '#22d3ee',
    bgColor: '#0b1020',
    transparentBg: false,
    gradientEnabled: true,
    gradientFrom: '#22d3ee',
    gradientTo: '#a855f7',
    gradientAngle: 45,
    dotStyle: 'extra-rounded',
    cornerSquareStyle: 'extra-rounded',
    cornerDotStyle: 'dot',
    ecLevel: 'Q',
    frame: { enabled: false, style: 'none' },
    logo: { dataUrl: null },
  },
}
