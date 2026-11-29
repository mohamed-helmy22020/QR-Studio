import type {
  CornerDotStyle,
  CornerSquareStyle,
  DotStyle,
} from '../../types'

export const DOT_OPTIONS: Array<{ value: DotStyle; label: string }> = [
  { value: 'square', label: 'Square' },
  { value: 'dots', label: 'Dots' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'classy', label: 'Classy' },
  { value: 'classy-rounded', label: 'Classy rounded' },
  { value: 'extra-rounded', label: 'Extra rounded' },
]

export const CORNER_SQUARE_OPTIONS: Array<{
  value: CornerSquareStyle
  label: string
}> = [
  { value: 'square', label: 'Square' },
  { value: 'dot', label: 'Dot' },
  { value: 'extra-rounded', label: 'Extra rounded' },
]

export const CORNER_DOT_OPTIONS: Array<{ value: CornerDotStyle; label: string }> =
  [
    { value: 'square', label: 'Square' },
    { value: 'dot', label: 'Dot' },
  ]
