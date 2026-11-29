import type {
  TemplateDefinition,
  TemplateField as TemplateFieldType,
  TemplateValues,
} from '../../lib/templates/types'
import { fieldId } from './helpers'
import { SelectTemplateField } from './SelectTemplateField'
import { SwitchTemplateField } from './SwitchTemplateField'
import { TextTemplateField } from './TextTemplateField'

/** Dispatches one guided field to the matching input component. */
export function TemplateField({
  definition,
  field,
  values,
  onChange,
}: {
  definition: TemplateDefinition
  field: TemplateFieldType
  values: TemplateValues
  onChange: (id: string, value: string) => void
}) {
  const id = fieldId(definition, field)
  const value = values[field.id] ?? ''
  const props = { id, field, value, onChange }

  if (field.type === 'checkbox') {
    return <SwitchTemplateField key={field.id} {...props} />
  }
  if (field.type === 'select') {
    return <SelectTemplateField key={field.id} {...props} />
  }
  return <TextTemplateField key={field.id} {...props} />
}
