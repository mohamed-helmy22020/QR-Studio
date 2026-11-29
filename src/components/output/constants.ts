import type { ErrorCorrectionLevel } from '../../types'

export const EC_OPTIONS: Array<{
  value: ErrorCorrectionLevel
  label: string
}> = [
  { value: 'L', label: 'L — low (7%)' },
  { value: 'M', label: 'M — medium (15%)' },
  { value: 'Q', label: 'Q — quartile (25%)' },
  { value: 'H', label: 'H — high (30%)' },
]

export const MIN_SIZE = 128
export const MAX_SIZE = 2048
