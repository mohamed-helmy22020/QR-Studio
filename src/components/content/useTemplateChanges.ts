import { useMemo } from 'react'
import { clampContent } from '../../lib/content'
import { getTemplate } from '../../lib/templates'
import type {
  TemplateConfig,
  TemplateKind,
  TemplateValues,
} from '../../lib/templates/types'

/** Resolves template defaults and regenerates the payload on every edit. */
export function useTemplateChanges(
  content: string,
  template: TemplateConfig,
  onChange: (next: { content: string; template: TemplateConfig }) => void,
) {
  const definition = getTemplate(template.kind)

  const values = useMemo<TemplateValues>(() => {
    if (!definition) return {}
    return { ...definition.defaults, ...template.values[definition.kind] }
  }, [definition, template.values])

  const changeKind = (kind: TemplateKind) => {
    if (kind === template.kind) return
    const nextDefinition = getTemplate(kind)
    if (!nextDefinition) {
      onChange({ content, template: { ...template, kind } })
      return
    }

    const nextValues = {
      ...nextDefinition.defaults,
      ...template.values[nextDefinition.kind],
    }
    onChange({
      content: clampContent(nextDefinition.build(nextValues)),
      template: {
        ...template,
        kind,
        values: { ...template.values, [nextDefinition.kind]: nextValues },
      },
    })
  }

  const changeValue = (id: string, value: string) => {
    if (!definition) return

    const nextValues: TemplateValues = { ...values, [id]: value }
    onChange({
      content: clampContent(definition.build(nextValues)),
      template: {
        ...template,
        values: { ...template.values, [definition.kind]: nextValues },
      },
    })
  }

  return { definition, values, changeKind, changeValue }
}
