import type { InputHTMLAttributes } from 'react'
import type { FieldError } from 'react-hook-form'

interface CheckboxFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: FieldError
}

export default function CheckboxField({
  label,
  error,
  id,
  ...props
}: CheckboxFieldProps) {
  return (
    <div className="checkbox-field-wrapper">
      <div className="checkbox-container">
        <input
          id={id}
          type="checkbox"
          className={`checkbox-field ${error ? 'checkbox-field--error' : ''}`}
          {...props}
        />
        <label htmlFor={id} className="checkbox-field-label">
          {label}
        </label>
      </div>
      {error && <span className="checkbox-field-error">{error.message}</span>}
    </div>
  )
}
