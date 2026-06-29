import React, { useState } from 'react'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { PasswordStrength } from '../ui/PasswordStrength'
import { ResetPasswordFormData } from '../../types/auth'

interface ResetPasswordScreenProps {
  onSubmit: (data: ResetPasswordFormData) => void
  onCancel: () => void
  loading?: boolean
}

const ResetPasswordScreen: React.FC<ResetPasswordScreenProps> = ({ onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState<ResetPasswordFormData>({
    newPassword: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<{ newPassword?: string; confirmPassword?: string }>({})
  
  const validate = () => {
    const newErrors: { newPassword?: string; confirmPassword?: string } = {}
    
    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required'
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
    }
  }
  
  return (
    <div className="w-full max-w-[450px] lg:max-w-[450px] animate-slide-up px-2">
      <div className="text-center mb-6 lg:mb-8">
        <h1 className="text-2xl lg:text-heading mb-2">Reset Password</h1>
        <p className="text-sm lg:text-body">Create a new secure password for your account</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            label="New Password"
            icon={Lock}
            placeholder="Enter new password"
            value={formData.newPassword}
            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
            error={errors.newPassword}
            aria-required="true"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[38px] text-muted hover:text-body transition-premium"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        
        {formData.newPassword && (
          <PasswordStrength password={formData.newPassword} />
        )}
        
        <div className="relative">
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            label="Confirm Password"
            icon={Lock}
            placeholder="Confirm new password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            error={errors.confirmPassword}
            aria-required="true"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-[38px] text-muted hover:text-body transition-premium"
            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        
        <div className="flex gap-3">
          <Button
            type="submit"
            fullWidth
            loading={loading}
            className="flex-1"
          >
            Reset Password
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            className="px-4"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}

export { ResetPasswordScreen }
