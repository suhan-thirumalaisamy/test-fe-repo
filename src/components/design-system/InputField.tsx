import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import type { FieldError } from 'react-hook-form'
import './input-field.css'

interface BaseFieldProps {
  label: string
  error?: FieldError
  helperText?: string
  id: string
}

interface InputFieldProps extends BaseFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  as?: 'input' | undefined
}

interface TextareaFieldProps extends BaseFieldProps, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  as: 'textarea'
}

type FieldProps = InputFieldProps | TextareaFieldProps

export function InputField({
  label,
  error,
  helperText,
  id,
  as,
  ...props
}: FieldProps) {
  return (
    <div className="input-field-wrapper">
      <label htmlFor={id} className="input-label">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          className={`input-field ${error ? 'input-field--error' : ''}`}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          className={`input-field ${error ? 'input-field--error' : ''}`}
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && <span className="input-error">{error.message}</span>}
      {helperText && !error && (
        <span className="input-helper">{helperText}</span>
      )}
    </div>
  )
}
