import { fieldLabelClass } from './styles'

export function RangeField({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  suffix = '',
  onChange,
  hint,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step?: number
  suffix?: string
  onChange: (value: number) => void
  hint?: string
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className={fieldLabelClass}>
          {label}
        </label>
        <output
          htmlFor={id}
          className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-xs tabular-nums text-muted"
        >
          {value}
          {suffix}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-5 w-full cursor-pointer"
      />
      {hint ? <p className="text-xs leading-5 text-muted">{hint}</p> : null}
    </div>
  )
}
