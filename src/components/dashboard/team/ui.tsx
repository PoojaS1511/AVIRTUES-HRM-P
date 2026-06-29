import { useEffect, useState } from 'react'
import { SiteStatus, statusStyles } from './teamData'

// Progress bar that animates its width from 0 on mount.
export function AnimatedBar({
  pct,
  colorClass,
  heightClass = 'h-1.5',
  delay = 0,
}: {
  pct: number
  colorClass: string
  heightClass?: string
  delay?: number
}) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 80 + delay)
    return () => clearTimeout(t)
  }, [pct, delay])

  return (
    <div className={`w-full ${heightClass} rounded-full bg-border/60 overflow-hidden`}>
      <div
        className={`${heightClass} rounded-full ${colorClass} transition-all duration-700 ease-out`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}

export function StatusBadge({ status }: { status: SiteStatus }) {
  const s = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold ${s.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  )
}
