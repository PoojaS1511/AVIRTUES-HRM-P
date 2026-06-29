import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function maskEmail(email: string): string {
  const [name, domain] = email.split('@')
  const [domainName, tld] = domain.split('.')
  
  if (name.length <= 2) {
    return `${name[0]}***@${domainName}.${tld}`
  }
  
  // Mask the name but keep the domain intact
  const maskedName = `${name.slice(0, 2)}${'*'.repeat(Math.max(name.length - 2, 3))}`
  return `${maskedName}@${domainName}.${tld}`
}

export function getPasswordStrength(password: string): {
  score: number
  label: string
  color: string
} {
  let score = 0
  
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^a-zA-Z0-9]/.test(password)) score++
  
  const levels = [
    { label: 'Weak', color: 'text-danger' },
    { label: 'Fair', color: 'text-warning' },
    { label: 'Good', color: 'text-info' },
    { label: 'Strong', color: 'text-success' },
    { label: 'Excellent', color: 'text-success' },
  ]
  
  return {
    score: (score / 5) * 100,
    ...levels[Math.min(score, 4)],
  }
}
