import type {
  CornerDotStyle,
  CornerSquareStyle,
  QRConfig,
} from '../../types'
import { SelectField } from '../ui'
import { CORNER_DOT_OPTIONS, CORNER_SQUARE_OPTIONS } from './constants'

/** Outer ring and center of the three finder patterns. */
export function CornerControls({
  config,
  update,
}: {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <SelectField
        id="corner-square-style"
        label="Corner square"
        value={config.cornerSquareStyle}
        onChange={(value) =>
          update({ cornerSquareStyle: value as CornerSquareStyle })
        }
        options={CORNER_SQUARE_OPTIONS}
        hint="The outer ring of the three finder patterns."
      />
      <SelectField
        id="corner-dot-style"
        label="Corner dot"
        value={config.cornerDotStyle}
        onChange={(value) => update({ cornerDotStyle: value as CornerDotStyle })}
        options={CORNER_DOT_OPTIONS}
        hint="The center of the finder patterns."
      />
    </div>
  )
}
