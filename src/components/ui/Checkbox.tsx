import React from 'react'
import { cn } from '../../lib/utils'

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`
    
    return (
      <div className="flex items-center gap-3">
        <input
          id={checkboxId}
          type="checkbox"
          ref={ref}
          className={cn(
            'w-5 h-5 rounded border-2 border-border bg-surface',
            'transition-premium focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none',
            'checked:bg-primary checked:border-primary',
            'cursor-pointer',
            className
          )}
          {...props}
        />
        {label && (
          <label 
            htmlFor={checkboxId}
            className="text-body cursor-pointer select-none"
          >
            {label}
          </label>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'

export { Checkbox }
