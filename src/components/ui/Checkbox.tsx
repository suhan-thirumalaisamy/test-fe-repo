import type { InputHTMLAttributes } from 'react'
import './checkbox.css'

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode
}

export function Checkbox({ label, id, ...props }: CheckboxProps) {
  return (
    <div className="checkbox-wrapper">
      <input
        id={id}
        type="checkbox"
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
