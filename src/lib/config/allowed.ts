import type {
  CornerDotStyle,
  CornerSquareStyle,
  DotStyle,
  ErrorCorrectionLevel,
  FrameStyle,
} from '../../types'

export const DOT_STYLES: DotStyle[] = [
  'square',
  'dots',
  'rounded',
  'classy',
  'classy-rounded',
  'extra-rounded',
]

export const CORNER_SQUARE_STYLES: CornerSquareStyle[] = [
  'square',
  'dot',
  'extra-rounded',
]

export const CORNER_DOT_STYLES: CornerDotStyle[] = ['square', 'dot']

export const FRAME_STYLES: FrameStyle[] = [
  'none',
  'rounded',
  'bordered',
  'label-bottom',
  'label-top',
]

export const EC_LEVELS: ErrorCorrectionLevel[] = ['L', 'M', 'Q', 'H']
