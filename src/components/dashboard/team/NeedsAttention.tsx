import { ComponentType } from 'react'
import { ClipboardList, UserX, Clock, FileWarning, ChevronRight } from 'lucide-react'
import { NavKey } from '../Sidebar'
import { pendingLeave, missingCheckins, lateTotal, expiringDocs } from './teamData'
import { AnimatedBar } from './ui'

interface Item {
  label: string
  count: number
  max: number
  icon: ComponentType<{ className?: string }>
  color: string
  bar: string
  nav: NavKey
}

export function NeedsAttention({ onNavigate }: { onNavigate: (k: NavKey) => void }) {
  const items: Item[] = [
    { label: 'Pending Leave Requests', count: pendingLeave, max: 20, icon: ClipboardList, color: 'text-purple bg-purple/10', bar: 'bg-purple', nav: 'leave-attendance' },
    { label: 'Missing Check-ins', count: missingCheckins, max: 40, icon: UserX, color: 'text-warning bg-warning/10', bar: 'bg-warning', nav: 'leave-attendance' },
    { label: 'Late Employees', count: lateTotal, max: 30, icon: Clock, color: 'text-info bg-info/10', bar: 'bg-info', nav: 'leave-attendance' },
    { label: 'Expiring Documents', count: expiringDocs, max: 20, icon: FileWarning, color: 'text-danger bg-danger/10', bar: 'bg-danger', nav: 'employee-management' },
  ]

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm p-4 h-full">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-heading">Needs Attention</h3>
        <p className="text-[11px] text-muted">Open operational issues</p>
      </div>

      <div className="space-y-2.5">
        {items.map((item, i) => {
          const pct = Math.min(100, Math.round((item.count / item.max) * 100))
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.nav)}
              className="w-full text-left flex items-center gap-3 p-2 rounded-lg hover:bg-border/30 transition-premium group"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>
                <item.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-heading truncate">{item.label}</span>
                  <span className="text-sm font-bold text-heading tabular-nums ml-2">{item.count}</span>
                </div>
                <AnimatedBar pct={pct} colorClass={item.bar} heightClass="h-1.5" delay={i * 80} />
              </div>
              <ChevronRight className="w-4 h-4 text-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
            </button>
          )
        })}
      </div>
    </div>
  )
}
