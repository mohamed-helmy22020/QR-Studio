/** Escapes text and attribute values before embedding them in SVG markup. */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Only known-safe colors reach the canvas/SVG output. */
export function sanitizeColor(value: string): string {
  return /^#[0-9a-f]{3,8}$/i.test(value) || value === 'transparent'
    ? value
    : '#000000'
}
