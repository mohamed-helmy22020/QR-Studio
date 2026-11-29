import { isLowContrast, logoRiskLevel } from '../../lib/config'
import type { QRConfig } from '../../types'
import { Alert } from '../ui'

/** Scannability and render errors, announced politely by Alert. */
export function PreviewWarnings({
  config,
  error,
}: {
  config: QRConfig
  error: string | null
}) {
  const risk = logoRiskLevel(config)
  const contrastIssue =
    !config.transparentBg &&
    (isLowContrast(config.fgColor, config.bgColor) ||
      (config.gradientEnabled &&
        (isLowContrast(config.gradientFrom, config.bgColor) ||
          isLowContrast(config.gradientTo, config.bgColor))))

  return (
    <div className="mt-4 space-y-2">
      {error ? <Alert tone="danger">{error}</Alert> : null}
      {risk === 'danger' ? (
        <Alert tone="danger">
          This logo covers about {Math.round((config.logo.size ** 2) / 100)}% of
          the code, more than level {config.ecLevel} can recover. Lower the logo
          size or switch to error correction H.
        </Alert>
      ) : risk === 'caution' ? (
        <Alert tone="warning">
          Large logo for error correction {config.ecLevel}. Test-scan before
          printing; level H is safer.
        </Alert>
      ) : null}
      {contrastIssue ? (
        <Alert tone="warning">
          Low contrast between the dots and background may stop phones from
          scanning. Darken the dots or lighten the background.
        </Alert>
      ) : null}
    </div>
  )
}
