import type { QRConfig } from '../types'
import { GradientControls } from './colors/GradientControls'
import { ColorField, Section, SwitchField } from './ui'

interface ColorsSectionProps {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
}

export function ColorsSection({ config, update }: ColorsSectionProps) {
  return (
    <Section
      id="colors"
      title="Colors"
      description="Keep strong contrast between dots and background for reliable scanning."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <ColorField
          id="fg-color"
          label="Foreground"
          value={config.fgColor}
          onChange={(fgColor) => update({ fgColor })}
        />
        <ColorField
          id="bg-color"
          label="Background"
          value={config.bgColor}
          onChange={(bgColor) => update({ bgColor })}
          hint={config.transparentBg ? 'Background is currently transparent.' : undefined}
        />
      </div>

      <SwitchField
        id="transparent-bg"
        label="Transparent background"
        checked={config.transparentBg}
        onChange={(transparentBg) => update({ transparentBg })}
        description="Exports with an alpha channel. Useful for overlaying on artwork."
      />

      <GradientControls config={config} update={update} />
    </Section>
  )
}
