import type { TemplateField } from '../../lib/templates/types'
import { Field, TextInput } from '../ui'
import { fieldWidth } from './helpers'
import { textareaClass } from './styles'

export function TextTemplateField({
  id,
  field,
  value,
  onChange,
}: {
  id: string
  field: TemplateField
  value: string
  onChange: (id: string, value: string) => void
}) {
  const input =
    field.type === 'textarea' ? (
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(field.id, event.target.value)}
        rows={3}
        placeholder={field.placeholder}
        maxLength={field.maxLength}
        required={field.required}
        className={textareaClass}
      />
    ) : (
      <TextInput
        id={id}
        type={field.type === 'datetime' ? 'datetime-local' : field.type}
        value={value}
        onChange={(event) => onChange(field.id, event.target.value)}
        placeholder={field.placeholder}
        maxLength={field.maxLength}
        required={field.required}
        autoComplete={field.autoComplete}
        inputMode={field.inputMode}
      />
    )

  return (
    <Field
      label={field.label}
      htmlFor={id}
      hint={field.hint}
      className={fieldWidth(field)}
    >
      {input}
    </Field>
  )
}
