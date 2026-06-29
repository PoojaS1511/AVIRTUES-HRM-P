import React, { useState } from 'react'
import { Mail, ArrowLeft } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { ForgotPasswordFormData } from '../../types/auth'

interface ForgotPasswordScreenProps {
  onSubmit: (data: ForgotPasswordFormData) => void
  onBack: () => void
  loading?: boolean
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onSubmit, onBack, loading }) => {
  const [formData, setFormData] = useState<ForgotPasswordFormData>({
    email: '',
  })
  const [error, setError] = useState<string>('')
  
  const validate = () => {
    if (!formData.email) {
      setError('Email is required')
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address')
      return false
    }
    setError('')
    return true
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
    }
  }
  
  return (
    <div className="w-full max-w-[450px] lg:max-w-[450px] animate-slide-up px-2">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-body hover:text-primary transition-premium mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-premium" />
        Back to Login
      </button>
      
      <div className="mb-6 lg:mb-8">
        <h1 className="text-2xl lg:text-heading mb-2">Forgot Password?</h1>
        <p className="text-sm lg:text-body">Enter your registered email address to receive a secure One-Time Password.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          type="email"
          label="Registered Email"
          icon={Mail}
          placeholder="Enter your registered email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={error}
          aria-required="true"
        />
        
        <Button
          type="submit"
          fullWidth
          loading={loading}
        >
          Send OTP
        </Button>
      </form>
    </div>
  )
}

export { ForgotPasswordScreen }
