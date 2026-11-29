import type { TemplateDefinition } from '../types'
import { buildVCard } from './build'
import { VCARD_DEFAULTS, VCARD_FIELDS } from './fields'

export const vcardTemplate: TemplateDefinition = {
  kind: 'vcard',
  label: 'vCard',
  description: 'Share contact details that save straight to an address book.',
  fields: VCARD_FIELDS,
  defaults: VCARD_DEFAULTS,
  build: buildVCard,
}
