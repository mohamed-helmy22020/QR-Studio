import { escapeText, oneLine } from '../escape'
import type { TemplateValues } from '../types'

/** Builds a vCard 3.0 payload, omitting empty optional fields. */
export function buildVCard(values: TemplateValues): string {
  const first = (values.firstName ?? '').trim()
  const last = (values.lastName ?? '').trim()
  const organization = (values.organization ?? '').trim()
  if (!first && !last && !organization) return ''

  const fullName = [first, last].filter(Boolean).join(' ') || organization
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeText(last)};${escapeText(first)};;;`,
    `FN:${escapeText(fullName)}`,
  ]

  if (organization) lines.push(`ORG:${escapeText(organization)}`)

  const title = (values.title ?? '').trim()
  if (title) lines.push(`TITLE:${escapeText(title)}`)

  const phone = oneLine(values.phone ?? '')
  if (phone) lines.push(`TEL;TYPE=CELL:${phone}`)

  const email = oneLine(values.email ?? '')
  if (email) lines.push(`EMAIL:${email}`)

  const website = oneLine(values.website ?? '')
  if (website) lines.push(`URL:${website}`)

  const address = (values.address ?? '').trim()
  if (address) lines.push(`ADR;TYPE=WORK:;;${escapeText(address)};;;;`)

  lines.push('END:VCARD')
  return lines.join('\n')
}
