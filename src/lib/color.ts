/** Hex colors accepted by editable color fields (#rgb or #rrggbb). */
export const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i

/** Normalizes a hex color to lower case, or returns null when it is invalid. */
export function normalizeHexColor(raw: string): string | null {
  return HEX_COLOR.test(raw) ? raw.toLowerCase() : null
}
