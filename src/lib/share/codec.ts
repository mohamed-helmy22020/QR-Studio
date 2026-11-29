import { MAX_DECODED_LENGTH } from './constants'

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  const chunkSize = 0x8000
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize))
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

async function compress(text: string): Promise<Uint8Array> {
  if (typeof CompressionStream === 'undefined') {
    throw new Error(
      'This browser cannot create compressed share links. Use Copy config instead.',
    )
  }
  const stream = new Blob([text])
    .stream()
    .pipeThrough(new CompressionStream('gzip'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

async function decompress(bytes: Uint8Array<ArrayBuffer>): Promise<string> {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error(
      'This browser cannot read compressed share links. Use Load config instead.',
    )
  }
  const stream = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream('gzip'))
  const text = await new Response(stream).text()
  if (text.length > MAX_DECODED_LENGTH) {
    throw new Error('That share link contains too much data.')
  }
  return text
}

/** JSON → gzip → base64url, ready for a URL hash. */
export async function encodeConfig(text: string): Promise<string> {
  return toBase64Url(await compress(text))
}

/** Reverses base64url → gzip → text. */
export function decodeConfig(bytes: string): Promise<string> {
  return decompress(fromBase64Url(bytes))
}
