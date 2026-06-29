import { ComponentType } from 'react'
import {
  Sparkles, TrendingUp, Wallet, Award, UserPlus, Target, FileCheck, AlertTriangle, Lightbulb,
} from 'lucide-react'

interface Insight {
  text: string
  icon: ComponentType<{ className?: string }>
  tone: string
  accent: string
}

const insights: Insight[] = [
  { text: 'Attendance improved 2.1% this week.', icon: TrendingUp, tone: 'text-success bg-success/10', accent: 'bg-success' },
  { text: 'June payroll is 94% complete.', icon: Wallet, tone: 'text-primary bg-primary/10', accent: 'bg-primary' },
  { text: 'Engineering achieved the highest productivity.', icon: Award, tone: 'text-success bg-success/10', accent: 'bg-success' },
  { text: 'Finance requires additional staffing.', icon: UserPlus, tone: 'text-warning bg-warning/10', accent: 'bg-warning' },
  { text: 'Recruitment target achieved for this month.', icon: Target, tone: 'text-success bg-success/10', accent: 'bg-success' },
  { text: 'Five leave requests need your approval.', icon: FileCheck, tone: 'text-info bg-info/10', accent: 'bg-info' },
  { text: 'Three compliance documents expire this week.', icon: AlertTriangle, tone: 'text-danger bg-danger/10', accent: 'bg-danger' },
  { text: 'Recommend reviewing pending approvals.', icon: Lightbulb, tone: 'text-purple bg-purple/10', accent: 'bg-purple' },
]

export function AIInsights() {
  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm p-3 h-full flex flex-col">
      <div className="flex items-center gap-1.5 mb-2">
        <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center shadow-sm">
          <Sparkles className="w-3 h-3 text-white" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-heading leading-tight">AVIRTUES
            HRM AI Insights</h3>
          <p className="text-[9px] text-gray-500">Recommendations</p>
        </div>
      </div>

      <div className="space-y-1 flex-1 overflow-y-auto no-scrollbar max-h-[340px]">
        {insights.map((ins, i) => (
          <div
            key={i}
            style={{ animationDelay: `${i * 50}ms` }}
            className="animate-slide-up relative flex items-center gap-1.5 p-2 pl-2.5 rounded-lg border border-border bg-background/40 hover:bg-surface hover:shadow-sm transition-all duration-300 overflow-hidden"
          >
            <span className={`absolute left-0 top-0 bottom-0 w-0.5 ${ins.accent}`} />
            <span className={`w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 ${ins.tone}`}>
              <ins.icon className="w-3 h-3" />
            </span>
            <p className="text-[10px] text-heading leading-snug">{ins.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
