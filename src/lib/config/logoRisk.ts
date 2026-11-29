import type { ErrorCorrectionLevel, QRConfig } from '../../types'

/** Percentage of codewords reserved for recovery at each EC level. */
const BUDGETS: Record<ErrorCorrectionLevel, number> = {
  L: 7,
  M: 15,
  Q: 25,
  H: 30,
}

export type LogoRisk = 'safe' | 'caution' | 'danger'

/**
 * Rough scannability check for logos. Error correction reserves a percentage of
 * codewords; a logo larger than that budget can make the code unreadable.
 */
export function logoRiskLevel(config: QRConfig): LogoRisk {
  if (!config.logo.dataUrl) return 'safe'
  const coverage = (config.logo.size * config.logo.size) / 100
  const budget = BUDGETS[config.ecLevel]
  if (coverage > budget) return 'danger'
  if (coverage > budget * 0.7) return 'caution'
  return 'safe'
}
