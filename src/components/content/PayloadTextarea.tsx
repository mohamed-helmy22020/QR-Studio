import { textareaClass } from './styles'

/** Read-only view of the string produced by the guided template form. */
export function PayloadTextarea({ content }: { content: string }) {
  return (
    <div>
      <label
        htmlFor="qr-template-payload"
        className="block text-[13px] font-medium text-ink"
      >
        Generated payload
      </label>
      <textarea
        id="qr-template-payload"
        value={content}
        readOnly
        rows={5}
        spellCheck={false}
        aria-describedby="qr-content-meta"
        className={textareaClass}
      />
    </div>
  )
}
