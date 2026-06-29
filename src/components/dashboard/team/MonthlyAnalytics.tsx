import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Download } from 'lucide-react'
import { analyticsData, analyticsMonths, MetricKey } from './teamData'

const W = 640
const H = 200
const PAD = 12

export function MonthlyAnalytics() {
  const [metric, setMetric] = useState<MetricKey>('attendance')
  const [hover, setHover] = useState<number | null>(null)
  const [len, setLen] = useState(0)
  const [drawn, setDrawn] = useState(false)
  const pathRef = useRef<SVGPathElement>(null)

  const series = analyticsData[metric]
  const values = series.values
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1

  const points = values.map((v, i) => {
    const x = PAD + (i / (values.length - 1)) * (W - PAD * 2)
    const y = PAD + (1 - (v - min) / span) * (H - PAD * 2)
    return { x, y }
  })
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const area = `${line} L${points[points.length - 1].x},${H - PAD} L${points[0].x},${H - PAD} Z`

  useEffect(() => {
    setDrawn(false)
    const l = pathRef.current?.getTotalLength() ?? 0
    setLen(l)
    const id = requestAnimationFrame(() => setDrawn(true))
    return () => cancelAnimationFrame(id)
  }, [metric])

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm p-4 h-full flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="text-base font-semibold text-heading">Monthly Analytics</h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-2 h-2 rounded-full" style={{ background: series.color }} />
            <span className="text-[11px] text-muted">{series.label}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value as MetricKey)}
              className="appearance-none pl-3 pr-7 py-1.5 text-xs font-medium rounded-lg border border-border bg-surface text-body hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-premium cursor-pointer"
              aria-label="Select metric"
            >
              {Object.entries(analyticsData).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none" />
          </div>
          <button className="p-1.5 rounded-lg border border-border text-muted hover:text-primary hover:border-primary/40 transition-premium" aria-label="Export chart">
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative flex-1" onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[180px]" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`grad-${metric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={series.color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={series.color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1={PAD} x2={W - PAD} y1={PAD + g * (H - PAD * 2)} y2={PAD + g * (H - PAD * 2)} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          <path d={area} fill={`url(#grad-${metric})`} className="transition-opacity duration-500" style={{ opacity: drawn ? 1 : 0 }} />
          <path
            ref={pathRef}
            d={line}
            fill="none"
            stroke={series.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{ strokeDasharray: len, strokeDashoffset: drawn ? 0 : len, transition: 'stroke-dashoffset 900ms ease-out' }}
          />
          {hover !== null && (
            <line x1={points[hover].x} x2={points[hover].x} y1={PAD} y2={H - PAD} stroke={series.color} strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          )}
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={hover === i ? 4 : 0} fill="#fff" stroke={series.color} strokeWidth="2.5" className="transition-all" />
          ))}
        </svg>

        {/* Hover hit zones */}
        <div className="absolute inset-0 flex">
          {values.map((_, i) => (
            <div key={i} className="flex-1" onMouseEnter={() => setHover(i)} />
          ))}
        </div>

        {hover !== null && (
          <div
            className="absolute -translate-x-1/2 -top-1 px-2 py-1 rounded-lg bg-heading text-white text-[10px] font-semibold shadow-lg pointer-events-none whitespace-nowrap"
            style={{ left: `${(hover / (values.length - 1)) * 100}%` }}
          >
            {analyticsMonths[hover]}: {values[hover]}{series.unit}
          </div>
        )}
      </div>

      <div className="flex justify-between mt-1.5 px-1">
        {analyticsMonths.map((m) => (
          <span key={m} className="text-[9px] text-muted">{m}</span>
        ))}
      </div>
    </div>
  )
}
