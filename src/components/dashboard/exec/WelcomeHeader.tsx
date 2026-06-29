import { useEffect, useState } from 'react'
import { LogIn, LogOut } from 'lucide-react'

function greeting(h: number) {
  if (h < 12) return 'Good Morning'
  if (h < 17) return 'Good Afternoon'
  return 'Good Evening'
}

export function WelcomeHeader() {
  const [now, setNow] = useState(new Date())
  const [checkedIn, setCheckedIn] = useState(true)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const dateLabel = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
  const timeLabel = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

  return (
    <div className="bg-surface rounded-lg border border-border p-3 shadow-sm relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.07] via-transparent to-primary/[0.04] pointer-events-none" />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
        <div>
          <h1 className="text-lg font-bold text-heading flex items-center gap-1.5">
            <span className="animate-pulse-slow text-base">👋</span> Welcome Back, Adrian
          </h1>
          <p className="text-xs font-semibold text-primary mt-0.5">{greeting(now.getHours())}!</p>
          <p className="text-[11px] text-gray-500">Real-time operational insights across your organization.</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="px-2 py-1 rounded-lg border border-border bg-background/60 text-center">
            <p className="text-[8px] text-muted leading-none mb-0.5">📅 Today</p>
            <p className="text-[10px] font-semibold text-heading whitespace-nowrap">{dateLabel}</p>
          </div>
          <div className="px-2 py-1 rounded-lg border border-border bg-background/60 text-center">
            <p className="text-[8px] text-muted leading-none mb-0.5">🕒 Live Clock</p>
            <p className="text-[10px] font-bold text-heading tabular-nums whitespace-nowrap">{timeLabel}</p>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg border border-border bg-background/60">
            <span className={`w-1.5 h-1.5 rounded-full ${checkedIn ? 'bg-success animate-pulse' : 'bg-muted'}`} />
            <span className="text-[9px] font-semibold text-heading">{checkedIn ? 'Working' : 'Off'}</span>
          </div>
          <button
            onClick={() => setCheckedIn((v) => !v)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-white shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] active:scale-95 ${
              checkedIn ? 'bg-danger hover:bg-danger/90' : 'bg-success hover:bg-success/90'
            }`}
          >
            {checkedIn ? <LogOut className="w-3 h-3" /> : <LogIn className="w-3 h-3" />}
            {checkedIn ? 'Out' : 'In'}
          </button>
        </div>
      </div>
    </div>
  )
}
