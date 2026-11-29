import type { DotStyle, QRConfig } from '../types'
import { CornerControls } from './dots/CornerControls'
import { DOT_OPTIONS } from './dots/constants'
import { Section, SelectField } from './ui'

interface DotsSectionProps {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
}

export function DotsSection({ config, update }: DotsSectionProps) {
  return (
    <Section
      id="dots"
      title="Dots"
      description="Shape the data modules and the three finder corners independently."
    >
      <SelectField
        id="dot-style"
        label="Dot style"
        value={config.dotStyle}
        onChange={(value) => update({ dotStyle: value as DotStyle })}
        options={DOT_OPTIONS}
      />
      <CornerControls config={config} update={update} />
    </Section>
  )
}
