import { useEffect, useState } from 'react'
import { cx } from '../../lib/cx'
import { normalizeHexColor } from '../../lib/color'
import { Field } from './Field'
import { inputClass } from './styles'

/** Color picker paired with a validated, editable hex text field. */
export function ColorField({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
}) {
  const [text, setText] = useState(value)
  const [invalid, setInvalid] = useState(false)

  useEffect(() => {
    setText(value)
    setInvalid(false)
  }, [value])

  const commit = (raw: string) => {
    const normalized = normalizeHexColor(raw)
    if (normalized) {
      onChange(normalized)
      setText(normalized)
      setInvalid(false)
    } else {
      setInvalid(true)
    }
  }

  const inputId = `${id}-text`
  return (
    <Field label={label} htmlFor={inputId} hint={hint}>
      <div className="flex items-center gap-2">
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-line">
          <input
            id={id}
            type="color"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            aria-label={`${label} color picker`}
            className="absolute -inset-2 h-14 w-14 cursor-pointer border-0 bg-transparent p-0"
          />
        </div>
        <input
          id={inputId}
          type="text"
          value={text}
          spellCheck={false}
          autoComplete="off"
          maxLength={7}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          onChange={(event) => {
            setText(event.target.value)
            const next = event.target.value.startsWith('#')
              ? event.target.value
              : `#${event.target.value}`
            if (normalizeHexColor(next)) commit(next)
            else setInvalid(true)
          }}
          onBlur={() => {
            if (!normalizeHexColor(text)) {
              setText(value)
              setInvalid(false)
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              commit(text)
            }
          }}
          className={cx(
            inputClass,
            'font-mono text-xs uppercase',
            invalid && 'border-danger focus:border-danger focus:ring-danger/20',
          )}
        />
      </div>
      {invalid ? (
        <p id={`${id}-error`} className="text-xs text-danger">
          Use a hex color, e.g. #4f46e5.
        </p>
      ) : null}
    </Field>
  )
}
