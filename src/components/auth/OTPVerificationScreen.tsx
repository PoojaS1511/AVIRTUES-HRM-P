import React, { useState, useEffect } from 'react'
import { CheckCircle, X } from 'lucide-react'
import { Button } from '../ui/Button'
import { OTPInput } from '../ui/OTPInput'
import { OTPFormData } from '../../types/auth'
import { maskEmail } from '../../lib/utils'

interface OTPVerificationScreenProps {
  email: string
  onSubmit: (data: OTPFormData) => void
  onResend: () => void
  onCancel: () => void
  loading?: boolean
}

const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({
  email,
  onSubmit,
  onResend,
  onCancel,
  loading,
}) => {
  const [otp, setOtp] = useState<string[]>(['', '', '', ''])
  const [error, setError] = useState<string>('')
  const [timeLeft, setTimeLeft] = useState(299) // 4:59 in seconds
  const [canResend, setCanResend] = useState(false)
  
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else {
      setCanResend(true)
    }
  }, [timeLeft])
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const otpValue = otp.join('')
    
    if (otpValue.length !== 4) {
      setError('Please enter the complete 4-digit OTP')
      return
    }
    
    setError('')
    onSubmit({ otp })
  }
  
  const handleResend = () => {
    setOtp(['', '', '', ''])
    setTimeLeft(299)
    setCanResend(false)
    setError('')
    onResend()
  }
  
  return (
    <div className="w-full max-w-[450px] lg:max-w-[450px] animate-slide-up px-2">
      {/* Success Badge */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-success" />
        </div>
        <span className="text-body font-medium">OTP Sent Successfully</span>
      </div>
      
      <div className="text-center mb-6 lg:mb-8">
        <h1 className="text-2xl lg:text-heading mb-2">Verify OTP</h1>
        <p className="text-sm lg:text-body">
          Enter the 4-digit code sent to <span className="text-body">{maskEmail(email)}</span>
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <OTPInput
          value={otp}
          onChange={setOtp}
          error={error}
        />
        
        {/* Timer */}
        <div className="flex items-center justify-center gap-2 text-body">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              className="text-primary hover:text-primary-hover font-medium transition-premium"
            >
              Resend OTP
            </button>
          ) : (
            <>
              <span className="text-muted">Resend OTP in</span>
              <span className="font-semibold text-heading font-button">{formatTime(timeLeft)}</span>
            </>
          )}
        </div>
        
        <div className="flex gap-3">
          <Button
            type="submit"
            fullWidth
            loading={loading}
            className="flex-1"
          >
            Verify
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            className="px-4"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}

export { OTPVerificationScreen }
