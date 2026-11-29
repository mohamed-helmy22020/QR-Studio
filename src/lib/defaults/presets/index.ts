import type { Preset } from '../../../types'
import { brandedPreset } from './branded'
import { classicPreset } from './classic'
import { darkPreset } from './dark'
import { minimalPreset } from './minimal'
import { neonPreset } from './neon'

export const PRESETS: Preset[] = [
  classicPreset,
  neonPreset,
  minimalPreset,
  brandedPreset,
  darkPreset,
]
