import { DollarSign, FileText, CheckCircle, Calendar, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const kpiData = [
  {
    title: 'Revenue',
    value: '$42.1K',
    icon: DollarSign,
    iconColor: 'text-success',
    iconBg: 'bg-success/10',
    trend: '+ 5.2%',
    trendColor: 'text-success',
    trendIcon: TrendingUp,
    trendBg: 'bg-success/10',
  },
  {
    title: 'Active Contracts',
    value: '78',
    icon: FileText,
    iconColor: 'text-primary',
    iconBg: 'bg-primary/10',
    trend: 'Stable',
    trendColor: 'text-primary',
    trendIcon: Minus,
    trendBg: 'bg-primary/10',
  },
  {
    title: 'Task Completion Rate',
    value: '88%',
    icon: CheckCircle,
    iconColor: 'text-success',
    iconBg: 'bg-success/10',
    trend: '+ 3.1%',
    trendColor: 'text-success',
    trendIcon: TrendingUp,
    trendBg: 'bg-success/10',
  },
  {
    title: 'Pending Invoices',
    value: '14',
    icon: Calendar,
    iconColor: 'text-danger',
    iconBg: 'bg-danger/10',
    trend: '- 2.5%',
    trendColor: 'text-danger',
    trendIcon: TrendingDown,
    trendBg: 'bg-danger/10',
  },
]

export function KPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {kpiData.map((kpi) => (
        <div
          key={kpi.title}
          className="bg-surface rounded-xl border border-border p-3 shadow-sm hover:shadow-md transition-premium flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wide text-gray-500 truncate">{kpi.title}</p>
              <p className="text-lg font-bold text-heading mt-0.5">{kpi.value}</p>
            </div>
            <div className={`w-8 h-8 rounded-lg ${kpi.iconBg} flex items-center justify-center flex-shrink-0`}>
              <kpi.icon className={`w-4 h-4 ${kpi.iconColor}`} />
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-semibold ${kpi.trendBg}`}>
              <kpi.trendIcon className={`w-2.5 h-2.5 ${kpi.trendColor}`} />
              <span className={kpi.trendColor}>{kpi.trend}</span>
            </div>
            <span className="text-[10px] text-muted">vs last month</span>
          </div>
        </div>
      ))}
    </div>
  )
}
