import type { QRConfig } from '../../types'
import { isRecord } from './guards'
import { normalizeConfig } from './normalizeConfig'

export function serializeConfig(config: QRConfig): string {
  return JSON.stringify(config, null, 2)
}

/** Parses untrusted JSON text through the single normalization gate. */
export function parseConfigJson(text: string): QRConfig {
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('That file is not valid JSON.')
  }
  if (!isRecord(parsed)) {
    throw new Error('The config must be a JSON object.')
  }
  return normalizeConfig(parsed)
}
