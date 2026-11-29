import type { ReactNode } from 'react'
import type { QRConfig } from '../../types'
import { FrameLabel } from './FrameLabel'
import { hasFrameLabel, isFramed } from './state'

/** Decorative wrapper that mirrors computeFrameLayout() with cqw units. */
export function PreviewFrame({
  config,
  qrNode,
}: {
  config: QRConfig
  qrNode: ReactNode
}) {
  const frame = config.frame
  const framed = isFramed(config)
  const bordered = framed && frame.style === 'bordered'
  const showLabel = hasFrameLabel(config)

  return (
    <div
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        padding: framed ? '5cqw' : undefined,
        border: bordered ? '1.8cqw solid' : undefined,
        borderColor: bordered ? frame.color : undefined,
        borderRadius: framed ? (bordered ? '4cqw' : '6cqw') : undefined,
        backgroundColor: framed && !bordered ? frame.color : undefined,
      }}
    >
      {showLabel && frame.style === 'label-top' ? (
        <FrameLabel config={config} />
      ) : null}
      {qrNode}
      {showLabel && frame.style === 'label-bottom' ? (
        <FrameLabel config={config} />
      ) : null}
    </div>
  )
}
