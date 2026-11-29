import { useState } from 'react'
import { readFileAsDataUrl, validateLogoFile } from '../lib/logo'
import type { QRConfig } from '../types'
import { LogoControls } from './logo/LogoControls'
import { LogoEmpty } from './logo/LogoEmpty'
import { LOGO_ACCEPT } from './logo/constants'
import { LogoPreview } from './logo/LogoPreview'
import { Alert, FileButton, Section } from './ui'

interface LogoSectionProps {
  config: QRConfig
  update: (patch: Partial<QRConfig>) => void
  onLogoSet: (dataUrl: string) => void
  onLogoClear: () => void
}

export function LogoSection({
  config,
  update,
  onLogoSet,
  onLogoClear,
}: LogoSectionProps) {
  const [error, setError] = useState<string | null>(null)
  const [reading, setReading] = useState(false)
  const logo = config.logo

  const handleFile = async (file: File) => {
    setError(null)
    const validationError = validateLogoFile(file)
    if (validationError) {
      setError(validationError)
      return
    }
    setReading(true)
    try {
      const dataUrl = await readFileAsDataUrl(file)
      onLogoSet(dataUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Logo upload failed.')
    } finally {
      setReading(false)
    }
  }

  return (
    <Section
      id="logo"
      title="Logo"
      description="Center an image in the code. PNG, JPG and SVG up to 2 MB."
    >
      {logo.dataUrl ? (
        <>
          <LogoPreview logo={logo} onClear={onLogoClear} />
          <LogoControls logo={logo} update={update} />
        </>
      ) : (
        <LogoEmpty reading={reading} onFile={handleFile} />
      )}

      {logo.dataUrl ? (
        <div className="flex flex-wrap gap-2">
          <FileButton
            accept={LOGO_ACCEPT}
            label={reading ? 'Reading…' : 'Replace logo'}
            onFile={handleFile}
          />
        </div>
      ) : null}

      {error ? <Alert tone="danger">{error}</Alert> : null}
    </Section>
  )
}
