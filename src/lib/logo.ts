export const MAX_LOGO_BYTES = 2 * 1024 * 1024

const ACCEPTED_TYPES = [
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'image/webp',
]

/** Returns a user-facing error message, or null when the file can be used. */
export function validateLogoFile(file: File): string | null {
  const hasAcceptedType = ACCEPTED_TYPES.includes(file.type)
  const looksLikeSvg =
    file.name.toLowerCase().endsWith('.svg') && file.type === 'image/svg+xml'
  if (!hasAcceptedType && !looksLikeSvg) {
    return 'Unsupported file type. Use a PNG, JPG, or SVG image.'
  }
  if (file.size > MAX_LOGO_BYTES) {
    return 'That image is larger than 2 MB. Please compress it and retry.'
  }
  return null
}

/** Reads an image file as an inline data URL (never uploaded). */
export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      if (typeof result === 'string' && result.startsWith('data:image/')) {
        resolve(result)
      } else {
        reject(new Error('That file could not be read as an image.'))
      }
    }
    reader.onerror = () => reject(new Error('That file could not be read.'))
    reader.readAsDataURL(file)
  })
}
