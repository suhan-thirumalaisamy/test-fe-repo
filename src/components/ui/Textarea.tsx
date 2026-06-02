import type { TextareaHTMLAttributes } from 'react'
import type { FieldError } from 'react-hook-form'
import './textarea.css'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: FieldError
  helperText?: string
}

export function Textarea({
  label,
  error,
  helperText,
  id,
  ...props
}: TextareaProps) {
  return (
    <div className="textarea-field-wrapper">
      <label htmlFor={id} className="textarea-label">
        {label}
      </label>
      <textarea
        id={id}
        className={`textarea-field ${error ? 'textarea-field--error' : ''}`}
        {...props}
      />
      {error && <span className="textarea-error">{error.message}</span>}
      {helperText && !error && (
        <span className="textarea-helper">{helperText}</span>
      )}
    </div>
  )
}
