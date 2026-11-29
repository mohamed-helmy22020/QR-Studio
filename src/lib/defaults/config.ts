import type { QRConfig } from '../../types'

export const DEFAULT_CONFIG: QRConfig = {
  content: 'https://example.com',
  template: { kind: 'text', values: {} },
  fgColor: '#0f172a',
  bgColor: '#ffffff',
  transparentBg: false,
  gradientEnabled: false,
  gradientFrom: '#6366f1',
  gradientTo: '#ec4899',
  gradientAngle: 45,
  dotStyle: 'square',
  cornerSquareStyle: 'square',
  cornerDotStyle: 'square',
  logo: {
    dataUrl: null,
    size: 24,
    margin: 6,
    hideDots: true,
  },
  frame: {
    enabled: false,
    style: 'label-bottom',
    color: '#4f46e5',
    label: 'Scan me',
    labelColor: '#ffffff',
    labelFontSize: 24,
  },
  size: 512,
  ecLevel: 'Q',
  margin: 20,
  filename: 'qr-code',
}
