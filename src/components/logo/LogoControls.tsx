import type { LogoConfig, QRConfig } from '../../types'
import { RangeField, SwitchField } from '../ui'

/** Size, padding and dot-hiding controls for an attached logo. */
export function LogoControls({
  logo,
  update,
}: {
  logo: LogoConfig
  update: (patch: Partial<QRConfig>) => void
}) {
  return (
    <>
      <RangeField
        id="logo-size"
        label="Logo size"
        value={logo.size}
        min={10}
        max={40}
        suffix="%"
        onChange={(size) => update({ logo: { ...logo, size } })}
        hint="Larger logos hide more data. Keep error correction high."
      />
      <RangeField
        id="logo-margin"
        label="Logo margin"
        value={logo.margin}
        min={0}
        max={30}
        suffix="px"
        onChange={(margin) => update({ logo: { ...logo, margin } })}
        hint="Extra clear space around the logo."
      />
      <SwitchField
        id="logo-hide-dots"
        label="Hide dots behind logo"
        checked={logo.hideDots}
        onChange={(hideDots) => update({ logo: { ...logo, hideDots } })}
        description="Removes modules underneath the image for a cleaner look."
      />
    </>
  )
}
