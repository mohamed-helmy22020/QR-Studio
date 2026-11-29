import { useEffect, useState } from 'react'
import { TextInput } from '../ui'
import { MAX_SIZE, MIN_SIZE } from './constants'

/** Numeric size field that clamps and commits on loss of focus or Enter. */
export function SizeInput({
  value,
  onChange,
}: {
  value: number
  onChange: (value: number) => void
}) {
  const [draft, setDraft] = useState(String(value))

  useEffect(() => setDraft(String(value)), [value])

  const commit = () => {
    const parsed = Math.round(Number(draft))
    if (!Number.isFinite(parsed)) {
      setDraft(String(value))
      return
    }
    const clamped = Math.min(MAX_SIZE, Math.max(MIN_SIZE, parsed))
    setDraft(String(clamped))
    onChange(clamped)
  }

  return (
    <div className="flex items-center gap-2">
      <TextInput
        id="output-size"
        type="number"
        inputMode="numeric"
        min={MIN_SIZE}
        max={MAX_SIZE}
        step={1}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault()
            commit()
          }
        }}
        className="font-mono tabular-nums"
      />
      <span className="text-xs text-muted">px</span>
    </div>
  )
}
