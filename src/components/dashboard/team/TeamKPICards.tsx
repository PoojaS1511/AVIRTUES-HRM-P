import { ComponentType } from 'react'
import {
  Users, UserCheck, Plane, Clock, ClipboardList, UserX, AlertTriangle, ShieldAlert,
  TrendingUp, TrendingDown, Minus,
} from 'lucide-react'
import { NavKey } from '../Sidebar'
import { useCountUp } from './useCountUp'
import {
  EmploymentType, aggregate, onLeaveTotal, lateTotal, pendingLeave,
  missingCheckins, needsAttention, criticalAlerts,
} from './teamData'

type Trend = 'up' | 'down' | 'flat'

interface Kpi {
  title: string
  value: number
  icon: ComponentType<{ className?: string }>
  tone: string
  trend: Trend
  delta: string
  compare: string
  nav: NavKey
}

const trendMeta: Record<Trend, { icon: ComponentType<{ className?: string }>; color: string; bg: string }> = {
  up: { icon: TrendingUp, color: 'text-success', bg: 'bg-success/10' },
  down: { icon: TrendingDown, color: 'text-danger', bg: 'bg-danger/10' },
  flat: { icon: Minus, color: 'text-primary', bg: 'bg-primary/10' },
}

function KpiCard({ kpi, onNavigate, index }: { kpi: Kpi; onNavigate: (k: NavKey) => void; index: number }) {
  const value = useCountUp(kpi.value)
  const t = trendMeta[kpi.trend]
  return (
    <button
      onClick={() => onNavigate(kpi.nav)}
      style={{ animationDelay: `${index * 50}ms` }}
      className="animate-slide-up text-left bg-surface rounded-xl border border-border p-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-primary/30"
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-gray-500 truncate">{kpi.title}</p>
          <p className="text-2xl font-bold text-heading mt-0.5 tabular-nums leading-none">{value}</p>
        </div>
        <div className={`w-8 h-8 rounded-lg ${kpi.tone} flex items-center justify-center flex-shrink-0`}>
          <kpi.icon className="w-4 h-4" />
        </div>
      </div>
      <div className="flex items-center gap-1.5 mt-2">
        <span className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold ${t.bg} ${t.color}`}>
          <t.icon className="w-2.5 h-2.5" />
          {kpi.delta}
        </span>
        <span className="text-[10px] text-muted truncate">{kpi.compare}</span>
      </div>
    </button>
  )
}

export function TeamKPICards({ empType, onNavigate }: { empType: EmploymentType; onNavigate: (k: NavKey) => void }) {
  const agg = aggregate(empType)
  const kpis: Kpi[] = [
    { title: 'Total Employees', value: agg.total, icon: Users, tone: 'bg-primary/10 text-primary', trend: 'up', delta: '+4', compare: 'vs last week', nav: 'employee-management' },
    { title: 'Present Today', value: agg.present, icon: UserCheck, tone: 'bg-success/10 text-success', trend: 'up', delta: '+2.1%', compare: 'vs yesterday', nav: 'leave-attendance' },
    { title: 'On Leave', value: onLeaveTotal, icon: Plane, tone: 'bg-info/10 text-info', trend: 'flat', delta: 'Stable', compare: 'vs yesterday', nav: 'leave-attendance' },
    { title: 'Late Check-ins', value: lateTotal, icon: Clock, tone: 'bg-warning/10 text-warning', trend: 'down', delta: '-3', compare: 'vs yesterday', nav: 'leave-attendance' },
    { title: 'Pending Leave', value: pendingLeave, icon: ClipboardList, tone: 'bg-purple/10 text-purple', trend: 'up', delta: '+2', compare: 'awaiting approval', nav: 'leave-attendance' },
    { title: 'Missing Check-ins', value: missingCheckins, icon: UserX, tone: 'bg-warning/10 text-warning', trend: 'down', delta: '-5', compare: 'vs yesterday', nav: 'leave-attendance' },
    { title: 'Needs Attention', value: needsAttention, icon: AlertTriangle, tone: 'bg-warning/10 text-warning', trend: 'up', delta: '+1', compare: 'open items', nav: 'leave-attendance' },
    { title: 'Critical Alerts', value: criticalAlerts, icon: ShieldAlert, tone: 'bg-danger/10 text-danger', trend: 'up', delta: '+1', compare: 'requires action', nav: 'leave-attendance' },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {kpis.map((kpi, i) => (
        <KpiCard key={kpi.title} kpi={kpi} index={i} onNavigate={onNavigate} />
      ))}
    </div>
  )
}
