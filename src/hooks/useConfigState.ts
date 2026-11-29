import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_CONFIG } from '../lib/defaults'
import { loadConfig, saveConfig } from '../lib/storage'
import type { Preset, QRConfig } from '../types'
import type { ShowToast } from './useToast'

/** Config state, patch helpers and debounced persistence. */
export function useConfigState(showToast: ShowToast) {
  const [config, setConfig] = useState<QRConfig>(loadConfig)

  /** Shallow merge; callers pass whole nested objects for logo/frame. */
  const update = useCallback((patch: Partial<QRConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }))
  }, [])

  /** Presets merge one level deep so they can carry partial logo/frame data. */
  const applyPreset = useCallback(
    (preset: Preset) => {
      setConfig((prev) => ({
        ...prev,
        ...preset.patch,
        logo: { ...prev.logo, ...preset.patch.logo },
        frame: { ...prev.frame, ...preset.patch.frame },
      }))
      showToast(`Applied the ${preset.name} preset.`)
    },
    [showToast],
  )

  const handleLogoSet = useCallback(
    (dataUrl: string) => {
      // A logo always ships with high error correction unless the user changes it.
      setConfig((prev) => ({
        ...prev,
        logo: { ...prev.logo, dataUrl },
        ecLevel: 'H',
      }))
      showToast('Logo added. Error correction set to H.')
    },
    [showToast],
  )

  const handleLogoClear = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      logo: { ...prev.logo, dataUrl: null },
    }))
    showToast('Logo removed.')
  }, [showToast])

  const handleLoadConfig = (next: QRConfig) => {
    setConfig(next)
    showToast('Config loaded.')
  }

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG)
    showToast('Everything reset to defaults.')
  }

  // Persist settings after a short idle period to avoid writing on every keystroke.
  useEffect(() => {
    const timer = window.setTimeout(() => saveConfig(config), 400)
    return () => window.clearTimeout(timer)
  }, [config])

  return {
    config,
    setConfig,
    update,
    applyPreset,
    handleLogoSet,
    handleLogoClear,
    handleLoadConfig,
    handleReset,
  }
}
