import React, { useRef, useEffect } from 'react'
import { cn } from '../../lib/utils'

interface OTPInputProps {
  length?: number
  value: string[]
  onChange: (value: string[]) => void
  error?: string
}

const OTPInput: React.FC<OTPInputProps> = ({ 
  length = 4, 
  value, 
  onChange, 
  error 
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  
  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])
  
  const handleChange = (index: number, digit: string) => {
    if (!/^\d*$/.test(digit)) return
    
    const newValue = [...value]
    newValue[index] = digit.slice(-1)
    onChange(newValue)
    
    // Auto-focus next input
    if (digit && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus()
    }
  }
  
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    
    // Handle arrow keys
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }
  
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, length)
    
    if (/^\d+$/.test(pastedData)) {
      const newValue = [...value]
      pastedData.split('').forEach((digit, i) => {
        if (i < length) {
          newValue[i] = digit
        }
      })
      onChange(newValue)
      
      // Focus the next empty input or the last one
      const nextEmptyIndex = newValue.findIndex(v => !v)
      const focusIndex = nextEmptyIndex === -1 ? length - 1 : nextEmptyIndex
      inputRefs.current[focusIndex]?.focus()
    }
  }
  
  return (
    <div className="space-y-2">
      <div className="flex gap-2 sm:gap-3 justify-center">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[index] || ''}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className={cn(
              'w-12 h-12 sm:w-14 sm:h-14 text-center text-xl:text-2xl font-bold rounded-xl border-2 border-border bg-surface',
              'transition-premium focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none',
              error && 'border-danger focus:border-danger focus:ring-danger/20'
            )}
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>
      {error && (
        <p className="text-sm text-danger text-center animate-fade-in" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export { OTPInput }
