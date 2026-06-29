import React, { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Checkbox } from '../ui/Checkbox'
import { LoginFormData } from '../../types/auth'

interface LoginScreenProps {
  onSubmit: (data: LoginFormData) => void
  onForgotPassword: () => void
  loading?: boolean
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSubmit, onForgotPassword, loading }) => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  
  const validate = () => {
    const newErrors: { email?: string; password?: string } = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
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
        <h1 className="text-2xl lg:text-heading mb-2">Welcome Back</h1>
        <p className="text-sm lg:text-body">Enter your credentials to access your account</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          type="email"
          label="Email Address"
          icon={Mail}
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          aria-required="true"
        />
        
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            label="Password"
            icon={Lock}
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            error={errors.password}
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
        
        <div className="flex items-center justify-between flex-wrap gap-2">
          <Checkbox
            id="remember"
            label="Remember me"
            checked={formData.rememberMe}
            onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
          />
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-sm text-primary hover:text-primary-hover font-medium transition-premium"
          >
            Forgot Password?
          </button>
        </div>
        
        <Button
          type="submit"
          fullWidth
          loading={loading}
          className="group"
        >
          Sign In
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-premium" />
        </Button>
      </form>
    </div>
  )
}

export { LoginScreen }
