import type { TemplateDefinition, TemplateField } from '../../lib/templates/types'

export function fieldId(definition: TemplateDefinition, field: TemplateField) {
  return `template-${definition.kind}-${field.id}`
}

export function fieldWidth(field: TemplateField): string | undefined {
  return field.type === 'textarea' || field.type === 'checkbox'
    ? 'sm:col-span-2'
    : undefined
}
