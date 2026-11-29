import type { FrameStyle, QRConfig } from '../types'
import { FRAME_OPTIONS } from './frame/constants'
import { FrameLabelControls } from './frame/FrameLabelControls'
import { ColorField, Section, SelectField, SwitchField } from './ui'

interface FrameSectionProps {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
}

export function FrameSection({ config, update }: FrameSectionProps) {
  const frame = config.frame
  const frameVisible = frame.enabled && frame.style !== 'none'
  const showLabel =
    frameVisible &&
    (frame.style === 'label-bottom' || frame.style === 'label-top')

  const patchFrame = (patch: Partial<QRConfig['frame']>) =>
    update({ frame: { ...frame, ...patch } })

  return (
    <Section
      id="frame"
      title="Frame"
      description="An optional decorative wrapper with a call-to-action label."
    >
      <SwitchField
        id="frame-enabled"
        label="Show frame"
        checked={frame.enabled}
        onChange={(enabled) => patchFrame({ enabled })}
        description="The exported image grows to fit the frame; the QR stays crisp."
      />

      {frame.enabled ? (
        <div className="space-y-5 border-t border-line pt-5">
          <SelectField
            id="frame-style"
            label="Frame style"
            value={frame.style}
            onChange={(value) => patchFrame({ style: value as FrameStyle })}
            options={FRAME_OPTIONS}
          />

          {frameVisible ? (
            <>
              <ColorField
                id="frame-color"
                label="Frame color"
                value={frame.color}
                onChange={(color) => patchFrame({ color })}
              />

              {showLabel ? (
                <FrameLabelControls frame={frame} patchFrame={patchFrame} />
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}
    </Section>
  )
}
