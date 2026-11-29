import { clampContent } from '../../lib/content'
import type { TemplateConfig } from '../../lib/templates/types'
import { textareaClass } from './styles'

/** Free-form content editor used when the Text template is selected. */
export function TextTextarea({
  content,
  template,
  onChange,
}: {
  content: string
  template: TemplateConfig
  onChange: (next: { content: string; template: TemplateConfig }) => void
}) {
  return (
    <div>
      <label htmlFor="qr-content" className="sr-only">
        QR code content
      </label>
      <textarea
        id="qr-content"
        value={content}
        onChange={(event) =>
          onChange({
            content: clampContent(event.target.value),
            template,
          })
        }
        rows={5}
        placeholder="https://example.com"
        aria-describedby="qr-content-meta"
        spellCheck={false}
        className={textareaClass}
      />
    </div>
  )
}
