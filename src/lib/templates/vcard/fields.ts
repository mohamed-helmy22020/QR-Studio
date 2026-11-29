import type { TemplateField, TemplateValues } from '../types'

export const VCARD_FIELDS: TemplateField[] = [
  {
    id: 'firstName',
    label: 'First name',
    type: 'text',
    autoComplete: 'given-name',
    maxLength: 100,
  },
  {
    id: 'lastName',
    label: 'Last name',
    type: 'text',
    autoComplete: 'family-name',
    maxLength: 100,
  },
  {
    id: 'organization',
    label: 'Organization',
    type: 'text',
    autoComplete: 'organization',
    maxLength: 200,
  },
  {
    id: 'title',
    label: 'Job title',
    type: 'text',
    autoComplete: 'organization-title',
    maxLength: 200,
  },
  {
    id: 'phone',
    label: 'Phone',
    type: 'tel',
    autoComplete: 'tel',
    maxLength: 50,
  },
  {
    id: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    maxLength: 200,
  },
  {
    id: 'website',
    label: 'Website',
    type: 'url',
    autoComplete: 'url',
    maxLength: 300,
  },
  {
    id: 'address',
    label: 'Address',
    type: 'textarea',
    autoComplete: 'street-address',
    maxLength: 300,
  },
]

export const VCARD_DEFAULTS: TemplateValues = {
  firstName: '',
  lastName: '',
  organization: '',
  title: '',
  phone: '',
  email: '',
  website: '',
  address: '',
}
