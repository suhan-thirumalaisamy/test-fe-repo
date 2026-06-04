import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import type { FieldError } from 'react-hook-form'
import './input-field.css'

interface BaseFieldProps {
  label: string
  error?: FieldError
  helperText?: string
  id?: string
}

interface InputFieldProps extends BaseFieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'as'> {
  as?: 'input'
}

interface TextareaFieldProps extends BaseFieldProps, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'as'> {
  as: 'textarea'
}

type FieldProps = InputFieldProps | TextareaFieldProps

export function InputField({
  label,
  error,
  helperText,
  id,
  as = 'input',
  ...props
}: FieldProps) {
  const Element = as === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="input-field-wrapper">
      <label htmlFor={id} className="input-label">
        {label}
      </label>
      <Element
        id={id}
        className={`input-field ${error ? 'input-field--error' : ''}`}
        {...(props as any)}
      />
      {error && <span className="input-error">{error.message}</span>}
      {helperText && !error && (
        <span className="input-helper">{helperText}</span>
      )}
    </div>
  )
}