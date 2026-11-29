import { normalizeConfig } from '../config'
import { decodeConfig } from './codec'
import { SHARE_PREFIX } from './constants'
import { toShareConfig } from './build'
import type { ShareConfig } from './types'

export function readShareHash(hash: string): string | null {
  if (!hash.startsWith(SHARE_PREFIX)) return null
  return hash.slice(SHARE_PREFIX.length) || null
}

export async function decodeSharePayload(payload: string): Promise<ShareConfig> {
  try {
    const text = await decodeConfig(payload)
    return toShareConfig(normalizeConfig(JSON.parse(text)))
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message.startsWith('This browser') ||
        error.message.startsWith('That share link contains'))
    ) {
      throw error
    }
    throw new Error('That share link could not be read.')
  }
}
