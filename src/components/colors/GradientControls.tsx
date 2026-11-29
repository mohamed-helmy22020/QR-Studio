import type { QRConfig } from '../../types'
import { ColorField, RangeField, SwitchField } from '../ui'

/** Gradient toggle plus the two stops and angle shown while enabled. */
export function GradientControls({
  config,
  update,
}: {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
}) {
  return (
    <div className="rounded-xl border border-line bg-surface-2/60 p-4">
      <SwitchField
        id="gradient-enabled"
        label="Gradient dots"
        checked={config.gradientEnabled}
        onChange={(gradientEnabled) => update({ gradientEnabled })}
        description="A smooth linear gradient across the QR pattern."
      />
      {config.gradientEnabled ? (
        <div className="mt-4 space-y-4 border-t border-line pt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <ColorField
              id="gradient-from"
              label="From"
              value={config.gradientFrom}
              onChange={(gradientFrom) => update({ gradientFrom })}
            />
            <ColorField
              id="gradient-to"
              label="To"
              value={config.gradientTo}
              onChange={(gradientTo) => update({ gradientTo })}
            />
          </div>
          <RangeField
            id="gradient-angle"
            label="Angle"
            value={config.gradientAngle}
            min={0}
            max={360}
            suffix="°"
            onChange={(gradientAngle) => update({ gradientAngle })}
          />
        </div>
      ) : null}
    </div>
  )
}
