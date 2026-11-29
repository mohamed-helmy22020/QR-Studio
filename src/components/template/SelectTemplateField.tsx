import type { TemplateField } from '../../lib/templates/types'
import { SelectField } from '../ui'

export function SelectTemplateField({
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
  return (
    <SelectField
      id={id}
      label={field.label}
      value={value}
      onChange={(next) => onChange(field.id, next)}
      options={field.options ?? []}
      hint={field.hint}
    />
  )
}
