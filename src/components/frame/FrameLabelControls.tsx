import type { QRConfig } from '../../types'
import { ColorField, Field, RangeField, TextInput } from '../ui'

/** Text, color and size controls for label frame styles. */
export function FrameLabelControls({
  frame,
  patchFrame,
}: {
  frame: QRConfig['frame']
  patchFrame: (patch: Partial<QRConfig['frame']>) => void
}) {
  return (
    <div className="space-y-5 rounded-xl border border-line bg-surface-2/60 p-4">
      <Field
        label="Label text"
        htmlFor="frame-label"
        hint="Up to 40 characters. Leave empty to hide the label."
      >
        <TextInput
          id="frame-label"
          type="text"
          maxLength={40}
          value={frame.label}
          placeholder="Scan me"
          onChange={(event) => patchFrame({ label: event.target.value })}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <ColorField
          id="frame-label-color"
          label="Label color"
          value={frame.labelColor}
          onChange={(labelColor) => patchFrame({ labelColor })}
        />
        <RangeField
          id="frame-label-size"
          label="Label size"
          value={frame.labelFontSize}
          min={10}
          max={48}
          suffix="px"
          onChange={(labelFontSize) => patchFrame({ labelFontSize })}
          hint="At 512px output; scales with size."
        />
      </div>
    </div>
  )
}
