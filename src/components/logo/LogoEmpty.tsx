import { FileButton } from '../ui'
import { LOGO_ACCEPT } from './constants'

/** Drop-zone style prompt shown when no logo is attached. */
export function LogoEmpty({
  reading,
  onFile,
}: {
  reading: boolean
  onFile: (file: File) => void
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-line-strong bg-surface-2/60 px-4 py-6 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-medium text-ink">No logo yet</p>
        <p className="mt-1 text-xs text-muted">
          Optional. Error correction switches to H for safety.
        </p>
      </div>
      <FileButton
        accept={LOGO_ACCEPT}
        label={reading ? 'Reading…' : 'Upload logo'}
        onFile={onFile}
      />
    </div>
  )
}
