import type { FrameStyle } from '../../types'

export const FRAME_OPTIONS: Array<{ value: FrameStyle; label: string }> = [
  { value: 'rounded', label: 'Rounded' },
  { value: 'bordered', label: 'Bordered' },
  { value: 'label-bottom', label: 'Label bottom' },
  { value: 'label-top', label: 'Label top' },
  { value: 'none', label: 'None' },
]
