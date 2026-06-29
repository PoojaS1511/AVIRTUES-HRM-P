import React from 'react'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'

interface SuccessScreenProps {
  onReturn: () => void
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ onReturn }) => {
  return (
    <div className="w-full max-w-[450px] lg:max-w-[450px] animate-scale-in text-center px-2">
      {/* Success Icon */}
      <div className="flex justify-center mb-6 lg:mb-8">
        <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-success/10 flex items-center justify-center animate-pulse-slow">
          <CheckCircle className="w-10 h-10 lg:w-12 lg:h-12 text-success" strokeWidth={2} />
        </div>
      </div>
      
      <h1 className="text-2xl lg:text-heading mb-3">Password Reset Successfully</h1>
      <p className="text-sm lg:text-body mb-6 lg:mb-8 max-w-md mx-auto">
        Your password has been updated successfully. You can now use your new password to sign in to your account.
      </p>
      
      <Button
        onClick={onReturn}
        fullWidth
        className="group"
      >
        Return to Login
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-premium" />
      </Button>
    </div>
  )
}

export { SuccessScreen }
