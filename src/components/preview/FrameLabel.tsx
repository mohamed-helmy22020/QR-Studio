import type { QRConfig } from '../../types'
import { PREVIEW_SIZE } from './constants'

/** Label band shown above or below the QR in the live preview. */
export function FrameLabel({ config }: { config: QRConfig }) {
  const { frame } = config
  if (!frame.label.trim()) return null
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center overflow-hidden whitespace-nowrap px-[2cqw] font-semibold"
      style={{
        height: '14cqw',
        color: frame.labelColor,
        fontSize: `${(frame.labelFontSize * 100) / PREVIEW_SIZE}cqw`,
        lineHeight: 1,
        textOverflow: 'ellipsis',
      }}
    >
      {frame.label}
    </div>
  )
}
