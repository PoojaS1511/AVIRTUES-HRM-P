export type AuthScreen = 'login' | 'forgot-password' | 'otp-verification' | 'reset-password' | 'success'

export interface LoginFormData {
  email: string
  password: string
  rememberMe: boolean
}

export interface ForgotPasswordFormData {
  email: string
}

export interface OTPFormData {
  otp: string[]
}

export interface ResetPasswordFormData {
  newPassword: string
  confirmPassword: string
}
