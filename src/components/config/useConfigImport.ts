import { parseConfigJson } from '../../lib/config'
import type { QRConfig } from '../../types'

const MAX_CONFIG_BYTES = 5 * 1024 * 1024

/** Reads and validates an imported JSON config, surfacing errors in the UI. */
export function useConfigImport(
  onLoadConfig: (config: QRConfig) => void,
  onError: (message: string | null) => void,
) {
  return async (file: File) => {
    onError(null)
    try {
      if (file.size > MAX_CONFIG_BYTES) {
        throw new Error('That file is too large to be a config.')
      }
      const text = await file.text()
      onLoadConfig(parseConfigJson(text))
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not load config.')
    }
  }
}
