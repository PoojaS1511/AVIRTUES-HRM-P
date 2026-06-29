import { useState } from 'react'
import { BrandingPanel } from './components/auth/BrandingPanel'
import { LoginScreen } from './components/auth/LoginScreen'
import { ForgotPasswordScreen } from './components/auth/ForgotPasswordScreen'
import { OTPVerificationScreen } from './components/auth/OTPVerificationScreen'
import { ResetPasswordScreen } from './components/auth/ResetPasswordScreen'
import { SuccessScreen } from './components/auth/SuccessScreen'
import { Dashboard } from './components/dashboard/Dashboard'
import { AuthScreen, LoginFormData, ForgotPasswordFormData, OTPFormData, ResetPasswordFormData } from './types/auth'

function App() {
  const [currentScreen, setCurrentScreen] = useState<AuthScreen>('login')
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  
  // Simulate API calls with delays
  const simulateApiCall = (callback: () => void) => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      callback()
    }, 1500)
  }
  
  const handleLogin = (data: LoginFormData) => {
    simulateApiCall(() => {
      console.log('Login:', data)
      setIsAuthenticated(true)
    })
  }
  
  const handleForgotPassword = (data: ForgotPasswordFormData) => {
    setEmail(data.email)
    simulateApiCall(() => {
      console.log('Forgot Password:', data)
      setCurrentScreen('otp-verification')
    })
  }
  
  const handleOTPVerify = (data: OTPFormData) => {
    simulateApiCall(() => {
      console.log('OTP Verify:', data)
      setCurrentScreen('reset-password')
    })
  }
  
  const handleResendOTP = () => {
    console.log('Resend OTP to:', email)
  }
  
  const handleResetPassword = (data: ResetPasswordFormData) => {
    simulateApiCall(() => {
      console.log('Reset Password:', data)
      setCurrentScreen('success')
    })
  }
  
  const handleCancel = () => {
    setCurrentScreen('login')
  }
  
  const handleReturnToLogin = () => {
    setCurrentScreen('login')
    setEmail('')
  }
  
  return (
    <>
      {isAuthenticated ? (
        <Dashboard onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <div className="min-h-screen bg-background flex flex-col lg:flex-row">
          {/* Branding Panel - Left Side */}
          <BrandingPanel screen={currentScreen} />
          
          {/* Form Panel - Right Side */}
          <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-12 xl:p-16 min-h-[50vh] lg:min-h-screen">
            <div className="w-full flex items-center justify-center">
              {currentScreen === 'login' && (
                <LoginScreen
                  onSubmit={handleLogin}
                  onForgotPassword={() => setCurrentScreen('forgot-password')}
                  loading={loading}
                />
              )}
              
              {currentScreen === 'forgot-password' && (
                <ForgotPasswordScreen
                  onSubmit={handleForgotPassword}
                  onBack={handleCancel}
                  loading={loading}
                />
              )}
              
              {currentScreen === 'otp-verification' && (
                <OTPVerificationScreen
                  email={email}
                  onSubmit={handleOTPVerify}
                  onResend={handleResendOTP}
                  onCancel={handleCancel}
                  loading={loading}
                />
              )}
              
              {currentScreen === 'reset-password' && (
                <ResetPasswordScreen
                  onSubmit={handleResetPassword}
                  onCancel={handleCancel}
                  loading={loading}
                />
              )}
              
              {currentScreen === 'success' && (
                <SuccessScreen
                  onReturn={handleReturnToLogin}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
