import type { TemplateField } from '../../lib/templates/types'
import { SwitchField } from '../ui'
import { fieldWidth } from './helpers'

export function SwitchTemplateField({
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
    <div className={fieldWidth(field)}>
      <SwitchField
        id={id}
        label={field.label}
        checked={value === 'true'}
        onChange={(checked) => onChange(field.id, checked ? 'true' : 'false')}
        description={field.hint}
      />
    </div>
  )
}
