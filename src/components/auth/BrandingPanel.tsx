import React from 'react'
import { Building2, ShieldCheck, Smartphone, Settings, Trophy } from 'lucide-react'

interface BrandingPanelProps {
  screen: 'login' | 'forgot-password' | 'otp-verification' | 'reset-password' | 'success'
}

const illustrations = {
  'login': {
    icon: Building2,
    title: 'Enterprise HR Management',
    description: 'Streamline your workforce with our comprehensive human resource platform. Built for modern teams.',
  },
  'forgot-password': {
    icon: ShieldCheck,
    title: 'Secure Account Recovery',
    description: 'Your security is our priority. Recover your account safely with our advanced protection systems.',
  },
  'otp-verification': {
    icon: Smartphone,
    title: 'Two-Factor Authentication',
    description: 'Add an extra layer of security to protect your account with instant verification.',
  },
  'reset-password': {
    icon: Settings,
    title: 'Account Settings',
    description: 'Manage your account preferences and security settings with ease.',
  },
  'success': {
    icon: Trophy,
    title: 'Welcome Back',
    description: 'Your account is ready. Access all the powerful features of AVIRTUES HRM.',
  },
}

const BrandingPanel: React.FC<BrandingPanelProps> = ({ screen }) => {
  const illustration = illustrations[screen]
  const Icon = illustration.icon
  
  return (
    <div className="hidden lg:flex lg:w-2/5 xl:w-2/5 2xl:w-1/3 flex-col justify-between bg-gradient-to-br from-primary/5 to-primary/10 p-6 lg:p-8 xl:p-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-primary-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center gap-2 lg:gap-3 mb-6 lg:mb-12">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center shadow-lg">
            <Building2 className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
          </div>
          <div>
            <h1 className="text-lg lg:text-2xl font-bold text-heading">AVIRTUES</h1>
            <p className="text-xs lg:text-sm text-body font-medium">HRM Platform</p>
          </div>
        </div>
        
        {/* Illustration */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            <div className="w-48 h-48 lg:w-64 lg:h-64 xl:w-72 xl:h-72 bg-gradient-to-br from-white to-white/50 rounded-3xl shadow-2xl flex items-center justify-center border border-white/20 backdrop-blur-sm">
              <Icon className="w-24 h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36 text-primary/80" strokeWidth={1.5} />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-2xl backdrop-blur-sm animate-float" style={{ animation: 'float 3s ease-in-out infinite' }} />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary-accent/20 rounded-xl backdrop-blur-sm animate-float" style={{ animation: 'float 4s ease-in-out infinite', animationDelay: '1s' }} />
          </div>
        </div>
        
        {/* Info Card */}
        <div className="glass rounded-2xl p-4 lg:p-6 shadow-xl">
          <h2 className="text-lg lg:text-xl font-bold text-heading mb-2">{illustration.title}</h2>
          <p className="text-sm lg:text-body leading-relaxed">{illustration.description}</p>
        </div>
        
        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted">© 2026 AVIRTUES HRM. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export { BrandingPanel }
