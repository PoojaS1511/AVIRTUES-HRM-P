import { ComponentType, useEffect, useState } from 'react'
import {
  Users, Briefcase, Handshake, FileCheck, Wallet, UserPlus, UserMinus, AlertTriangle,
  TrendingUp, TrendingDown, Minus,
} from 'lucide-react'
import { NavKey } from '../Sidebar'
import { useCountUp } from '../team/useCountUp'

type Trend = 'up' | 'down' | 'flat'

interface Kpi {
  title: string
  value: number
  suffix?: string
  sub: string
  icon: ComponentType<{ className?: string }>
  tone: string
  trend: Trend
  tooltip: string
  nav: NavKey
}

const kpis: Kpi[] = [
  { title: 'Total Employees', value: 233, sub: '+8 this month', icon: Users, tone: 'bg-primary/10 text-primary', trend: 'up', tooltip: 'Total active employees across the organization', nav: 'employee-management' },
  { title: 'Active Projects', value: 18, sub: '2 completed', icon: Briefcase, tone: 'bg-info/10 text-info', trend: 'up', tooltip: 'Projects currently in progress', nav: 'project' },
  { title: 'Active Clients', value: 12, sub: '+1 this month', icon: Handshake, tone: 'bg-success/10 text-success', trend: 'up', tooltip: 'Clients with active engagements', nav: 'company-setup' },
  { title: 'Pending Approvals', value: 15, sub: 'Requires action', icon: FileCheck, tone: 'bg-warning/10 text-warning', trend: 'flat', tooltip: 'Requests awaiting your approval', nav: 'leave-attendance' },
  { title: 'Payroll Progress', value: 94, suffix: '%', sub: 'June payroll', icon: Wallet, tone: 'bg-purple/10 text-purple', trend: 'up', tooltip: 'June payroll completion progress', nav: 'employment' },
  { title: 'New Joinings', value: 8, sub: 'This month', icon: UserPlus, tone: 'bg-success/10 text-success', trend: 'up', tooltip: 'Employees onboarded this month', nav: 'employee-management' },
  { title: 'Employee Exits', value: 2, sub: 'This month', icon: UserMinus, tone: 'bg-danger/10 text-danger', trend: 'down', tooltip: 'Employees exited this month', nav: 'employee-management' },
  { title: 'Compliance Alerts', value: 3, sub: 'Needs review', icon: AlertTriangle, tone: 'bg-warning/10 text-warning', trend: 'flat', tooltip: 'Open compliance items needing review', nav: 'company-setup' },
]

const trendMeta: Record<Trend, { icon: ComponentType<{ className?: string }>; color: string }> = {
  up: { icon: TrendingUp, color: 'text-success' },
  down: { icon: TrendingDown, color: 'text-danger' },
  flat: { icon: Minus, color: 'text-muted' },
}

function Card({ kpi, index, onNavigate }: { kpi: Kpi; index: number; onNavigate: (k: NavKey) => void }) {
  const value = useCountUp(kpi.value)
  const t = trendMeta[kpi.trend]
  return (
    <button
      onClick={() => onNavigate(kpi.nav)}
      title={kpi.tooltip}
      style={{ animationDelay: `${index * 50}ms` }}
      className="animate-slide-up text-left bg-surface rounded-lg border border-border p-3 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-primary/30"
    >
      <div className="flex items-start justify-between">
        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide truncate pr-2">{kpi.title}</p>
        <div className={`w-7 h-7 rounded-lg ${kpi.tone} flex items-center justify-center flex-shrink-0`}>
          <kpi.icon className="w-3.5 h-3.5" />
        </div>
      </div>
      <p className="text-xl font-black text-heading mt-2 tabular-nums leading-none">{value}{kpi.suffix}</p>
      <div className="flex items-center gap-1 mt-1.5">
        <t.icon className={`w-2.5 h-2.5 ${t.color}`} />
        <span className="text-[10px] text-gray-500 truncate font-medium">{kpi.sub}</span>
      </div>
    </button>
  )
}

function Skeleton({ index }: { index: number }) {
  return (
    <div style={{ animationDelay: `${index * 40}ms` }} className="animate-pulse bg-surface rounded-lg border border-border p-3 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="h-2 w-16 rounded bg-border" />
        <div className="w-7 h-7 rounded-lg bg-border" />
      </div>
      <div className="h-5 w-12 rounded bg-border mt-2" />
      <div className="h-1.5 w-20 rounded bg-border mt-1.5" />
    </div>
  )
}

export function ExecKPICards({ onNavigate }: { onNavigate: (k: NavKey) => void }) {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 550)
    return () => clearTimeout(id)
  }, [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-2.5">
      {loading
        ? kpis.map((_, i) => <Skeleton key={i} index={i} />)
        : kpis.map((kpi, i) => <Card key={kpi.title} kpi={kpi} index={i} onNavigate={onNavigate} />)}
    </div>
  )
}
