import type {
  TemplateDefinition,
  TemplateValues,
} from '../lib/templates/types'
import { TemplateField } from './template/TemplateField'

export function TemplateForm({
  definition,
  values,
  onChange,
}: {
  definition: TemplateDefinition
  values: TemplateValues
  onChange: (id: string, value: string) => void
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {definition.fields.map((field) => (
        <TemplateField
          key={field.id}
          definition={definition}
          field={field}
          values={values}
          onChange={onChange}
        />
      ))}
    </div>
  )
}
