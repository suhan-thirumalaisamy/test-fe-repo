import type { InputHTMLAttributes } from 'react'
import type { FieldError } from 'react-hook-form'

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: FieldError
  helperText?: string
  as?: 'input' | 'textarea'
}

export default function FormField({
  label,
  error,
  helperText,
  id,
  as = 'input',
  ...props
}: FormFieldProps) {
  const Element = as === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="form-field-wrapper">
      <label htmlFor={id} className="form-field-label">
        {label}
      </label>
      <Element
        id={id}
        className={`form-field ${error ? 'form-field--error' : ''}`}
        {...(props as any)}
      />
      {error && <span className="form-field-error">{error.message}</span>}
      {helperText && !error && (
        <span className="form-field-helper">{helperText}</span>
      )}
    </div>
  )
}
