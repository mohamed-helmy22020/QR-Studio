import type { InputHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'
import { inputClass } from './styles'

export function TextInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cx(inputClass, className)} />
}
