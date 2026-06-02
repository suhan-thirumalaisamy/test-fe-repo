import type { TextareaHTMLAttributes } from 'react'
import './TextArea.css'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  helperText?: string
  id: string
}

export function TextArea({
  label,
  error,
  helperText,
  id,
  ...props
}: TextAreaProps) {
  return (
    <div className="textarea-wrapper">
      <label htmlFor={id} className="textarea-label">
        {label}
      </label>
      <textarea
        id={id}
        className={`textarea-input ${error ? 'textarea-input--error' : ''}`}
        {...props}
      />
      {error && <span className="textarea-error">{error}</span>}
      {helperText && !error && (
        <span className="textarea-helper">{helperText}</span>
      )}
    </div>
  )
}
