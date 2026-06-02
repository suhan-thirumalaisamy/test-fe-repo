import type { InputHTMLAttributes } from 'react'
import './Checkbox.css'

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  id: string
}

export function Checkbox({ label, id, ...props }: CheckboxProps) {
  return (
    <div className="checkbox-wrapper">
      <input
        type="checkbox"
        id={id}
        className="checkbox-input"
        {...props}
      />
      {label && (
        <label htmlFor={id} className="checkbox-label">
          {label}
        </label>
      )}
    </div>
  )
}
