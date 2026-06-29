export function WelcomeBanner() {
  return (
    <div className="bg-surface rounded-xl border border-border p-3.5 shadow-sm relative overflow-hidden">
      <div className="relative z-10">
        <h1 className="text-sm md:text-base font-bold text-heading mb-0.5">Welcome Back, Adrian</h1>
        <p className="text-xs text-body">Here's a breakdown of today's operational analytics and teams.</p>
      </div>
      
      {/* Wave Graphic */}
      <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-10">
        <svg viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,100 C50,80 100,60 150,80 C175,90 200,100 200,100 L200,100 L0,100 Z"
            fill="currentColor"
            className="text-primary"
          />
          <path
            d="M0,100 C40,70 80,50 120,70 C160,90 200,100 200,100 L200,100 L0,100 Z"
            fill="currentColor"
            className="text-primary"
            opacity="0.5"
          />
        </svg>
      </div>
    </div>
  )
}
