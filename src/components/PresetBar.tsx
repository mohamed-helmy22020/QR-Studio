import { PRESETS } from '../lib/defaults'
import type { Preset } from '../types'
import { PresetCard } from './presets/PresetCard'

interface PresetBarProps {
  onApply: (preset: Preset) => void
}

export function PresetBar({ onApply }: PresetBarProps) {
  return (
    <section aria-labelledby="presets-heading">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2
          id="presets-heading"
          className="text-[13px] font-semibold uppercase tracking-wider text-muted"
        >
          Presets
        </h2>
        <p className="text-xs text-muted">One click, fully restyled</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {PRESETS.map((preset) => (
          <PresetCard key={preset.id} preset={preset} onApply={onApply} />
        ))}
      </div>
    </section>
  )
}
