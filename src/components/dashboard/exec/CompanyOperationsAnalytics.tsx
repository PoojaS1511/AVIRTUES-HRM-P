import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Download } from 'lucide-react'

const W = 640
const H = 200
const PAD = 14
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

type MetricKey = 'growth' | 'recruitment' | 'payroll' | 'leave' | 'overtime' | 'org'

const data: Record<MetricKey, { label: string; unit: string; color: string; values: number[] }> = {
  growth: { label: 'Employee Growth', unit: '', color: '#2563EB', values: [180, 188, 195, 202, 208, 214, 219, 223, 226, 229, 231, 233] },
  recruitment: { label: 'Recruitment Trend', unit: '', color: '#22C55E', values: [6, 9, 7, 12, 10, 14, 11, 15, 9, 13, 16, 12] },
  payroll: { label: 'Payroll Cost', unit: 'k', color: '#8B5CF6', values: [410, 425, 430, 448, 455, 470, 482, 495, 488, 502, 515, 524] },
  leave: { label: 'Leave Trend', unit: '', color: '#F59E0B', values: [22, 28, 19, 24, 31, 26, 20, 23, 18, 27, 30, 21] },
  overtime: { label: 'Overtime Trend', unit: 'h', color: '#3B82F6', values: [120, 140, 110, 160, 175, 150, 165, 180, 145, 170, 190, 160] },
  org: { label: 'Organization Growth', unit: '%', color: '#0EA5E9', values: [62, 65, 68, 70, 73, 75, 78, 80, 82, 84, 86, 88] },
}

export function CompanyOperationsAnalytics() {
  const [metric, setMetric] = useState<MetricKey>('growth')
  const [range, setRange] = useState('2026')
  const [hover, setHover] = useState<number | null>(null)
  const [len, setLen] = useState(0)
  const [drawn, setDrawn] = useState(false)
  const pathRef = useRef<SVGPathElement>(null)

  const series = data[metric]
  const values = series.values
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const points = values.map((v, i) => ({
    x: PAD + (i / (values.length - 1)) * (W - PAD * 2),
    y: PAD + (1 - (v - min) / span) * (H - PAD * 2),
  }))
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const area = `${line} L${points[points.length - 1].x},${H - PAD} L${points[0].x},${H - PAD} Z`

  useEffect(() => {
    setDrawn(false)
    setLen(pathRef.current?.getTotalLength() ?? 0)
    const id = requestAnimationFrame(() => setDrawn(true))
    return () => cancelAnimationFrame(id)
  }, [metric])

  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm p-3 h-full flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div>
          <h3 className="text-sm font-semibold text-heading">Company Operations Analytics</h3>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: series.color }} />
            <span className="text-[10px] text-gray-500">{series.label}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <div className="relative">
            <select value={range} onChange={(e) => setRange(e.target.value)} aria-label="Date range" className="appearance-none pl-2 pr-5 py-1 text-[10px] font-medium rounded-lg border border-border bg-surface text-body hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-premium cursor-pointer">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-muted pointer-events-none" />
          </div>
          <div className="relative">
            <select value={metric} onChange={(e) => setMetric(e.target.value as MetricKey)} aria-label="Select metric" className="appearance-none pl-2 pr-5 py-1 text-[10px] font-medium rounded-lg border border-border bg-surface text-body hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-premium cursor-pointer">
              {Object.entries(data).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-muted pointer-events-none" />
          </div>
          <button className="p-1 rounded-lg border border-border text-muted hover:text-primary hover:border-primary/40 transition-premium" aria-label="Export chart">
            <Download className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="relative flex-1" onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[170px]" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`og-${metric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={series.color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={series.color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1={PAD} x2={W - PAD} y1={PAD + g * (H - PAD * 2)} y2={PAD + g * (H - PAD * 2)} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          <path d={area} fill={`url(#og-${metric})`} className="transition-opacity duration-500" style={{ opacity: drawn ? 1 : 0 }} />
          <path ref={pathRef} d={line} fill="none" stroke={series.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
            style={{ strokeDasharray: len, strokeDashoffset: drawn ? 0 : len, transition: 'stroke-dashoffset 900ms ease-out' }} />
          {hover !== null && (
            <line x1={points[hover].x} x2={points[hover].x} y1={PAD} y2={H - PAD} stroke={series.color} strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          )}
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={hover === i ? 4 : 0} fill="#fff" stroke={series.color} strokeWidth="2.5" className="transition-all" />
          ))}
        </svg>
        <div className="absolute inset-0 flex">
          {values.map((_, i) => <div key={i} className="flex-1" onMouseEnter={() => setHover(i)} />)}
        </div>
        {hover !== null && (
          <div className="absolute -translate-x-1/2 -top-0.5 px-1.5 py-0.5 rounded-lg bg-heading text-white text-[10px] font-semibold shadow-lg pointer-events-none whitespace-nowrap"
            style={{ left: `${(hover / (values.length - 1)) * 100}%` }}>
            {months[hover]}: {series.unit === 'k' ? '$' : ''}{values[hover]}{series.unit}
          </div>
        )}
      </div>

      <div className="flex justify-between mt-1 px-0.5">
        {months.map((m) => <span key={m} className="text-[9px] text-muted">{m}</span>)}
      </div>
    </div>
  )
}
