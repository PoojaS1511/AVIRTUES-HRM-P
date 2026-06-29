import React from 'react'
import { cn } from '../../lib/utils'
import { getPasswordStrength } from '../../lib/utils'

interface PasswordStrengthProps {
  password: string
}

const PasswordStrength: React.FC<PasswordStrengthProps> = ({ password }) => {
  const { score, label, color } = getPasswordStrength(password)
  
  const rules = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'At least 12 characters', met: password.length >= 12 },
    { label: 'Uppercase & lowercase', met: /[a-z]/.test(password) && /[A-Z]/.test(password) },
    { label: 'At least one number', met: /\d/.test(password) },
    { label: 'Special character', met: /[^a-zA-Z0-9]/.test(password) },
  ]
  
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
          <div
            className={cn(
              'h-full transition-all duration-300 ease-out',
              score >= 80 && 'bg-success',
              score >= 60 && score < 80 && 'bg-info',
              score >= 40 && score < 60 && 'bg-warning',
              score < 40 && 'bg-danger'
            )}
            style={{ width: `${score}%` }}
          />
        </div>
        <span className={cn('text-sm font-medium', color)}>{label}</span>
      </div>
      
      <ul className="space-y-2">
        {rules.map((rule, index) => (
          <li key={index} className="flex items-center gap-2 text-sm">
            <div className={cn(
              'w-5 h-5 rounded-full flex items-center justify-center transition-premium',
              rule.met ? 'bg-success/10 text-success' : 'bg-border text-muted'
            )}>
              {rule.met && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className={cn(rule.met ? 'text-body' : 'text-muted')}>
              {rule.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { PasswordStrength }
