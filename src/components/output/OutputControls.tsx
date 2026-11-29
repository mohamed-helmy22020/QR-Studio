import type { ErrorCorrectionLevel, QRConfig } from '../../types'
import { Field, RangeField, SelectField, TextInput } from '../ui'
import { EC_OPTIONS } from './constants'
import { SizeInput } from './SizeInput'

/** Size, error correction, quiet zone and filename controls. */
export function OutputControls({
  config,
  update,
}: {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Image size"
          htmlFor="output-size"
          hint="128–2048 px. The whole image, frame included."
        >
          <SizeInput value={config.size} onChange={(size) => update({ size })} />
        </Field>
        <SelectField
          id="ec-level"
          label="Error correction"
          value={config.ecLevel}
          onChange={(value) =>
            update({ ecLevel: value as ErrorCorrectionLevel })
          }
          options={EC_OPTIONS}
          hint={
            config.logo.dataUrl
              ? 'H is recommended with a logo.'
              : 'Higher levels survive more damage.'
          }
        />
      </div>

      <RangeField
        id="quiet-zone"
        label="Margin (quiet zone)"
        value={config.margin}
        min={0}
        max={80}
        suffix="px"
        onChange={(margin) => update({ margin })}
        hint="Leave at least 16px for reliable scanning. Scales with image size."
      />

      <Field
        label="Filename"
        htmlFor="filename"
        hint="The extension is added automatically."
      >
        <TextInput
          id="filename"
          type="text"
          value={config.filename}
          maxLength={80}
          spellCheck={false}
          placeholder="qr-code"
          onChange={(event) => update({ filename: event.target.value })}
          className="font-mono"
        />
      </Field>
    </>
  )
}
