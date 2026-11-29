import type {
  TemplateConfig,
} from '../lib/templates/types'
import { ContentMeta } from './content/ContentMeta'
import { PayloadTextarea } from './content/PayloadTextarea'
import { TextTextarea } from './content/TextTextarea'
import { useTemplateChanges } from './content/useTemplateChanges'
import { TemplateForm } from './TemplateForm'
import { TemplatePicker } from './TemplatePicker'

interface ContentEditorProps {
  content: string
  template: TemplateConfig
  onChange: (next: { content: string; template: TemplateConfig }) => void
}

export function ContentEditor({
  content,
  template,
  onChange,
}: ContentEditorProps) {
  const { definition, values, changeKind, changeValue } = useTemplateChanges(
    content,
    template,
    onChange,
  )

  return (
    <div className="space-y-4">
      <TemplatePicker value={template.kind} onChange={changeKind} />

      {definition ? (
        <>
          <p className="text-xs leading-5 text-muted">
            {definition.description} Switching templates replaces the current
            content.
          </p>
          <TemplateForm
            definition={definition}
            values={values}
            onChange={changeValue}
          />
          <PayloadTextarea content={content} />
        </>
      ) : (
        <TextTextarea content={content} template={template} onChange={onChange} />
      )}

      <ContentMeta content={content} generated={Boolean(definition)} />
    </div>
  )
}
