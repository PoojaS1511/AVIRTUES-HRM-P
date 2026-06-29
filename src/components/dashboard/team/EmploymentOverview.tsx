import { EmploymentType, typeBreakdown, totalEmployees } from './teamData'

interface Tab {
  key: EmploymentType
  label: string
  count: number
}

const tabs: Tab[] = [
  { key: 'all', label: 'All', count: totalEmployees },
  ...typeBreakdown.map((t) => ({ key: t.key as EmploymentType, label: t.label, count: t.total })),
]

interface Props {
  empType: EmploymentType
  onEmpType: (v: EmploymentType) => void
}

export function EmploymentOverview({ empType, onEmpType }: Props) {
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.key === empType))
  const widthPct = 100 / tabs.length

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm p-1.5">
      <div className="relative flex overflow-x-auto no-scrollbar">
        {/* Sliding active indicator */}
        <span
          className="absolute bottom-0 h-0.5 bg-primary rounded-full transition-transform duration-300 ease-out"
          style={{ width: `${widthPct}%`, transform: `translateX(${activeIndex * 100}%)` }}
        />
        {tabs.map((tab) => {
          const isActive = tab.key === empType
          return (
            <button
              key={tab.key}
              onClick={() => onEmpType(tab.key)}
              className="flex-1 min-w-[88px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg transition-premium"
            >
              <span className={`text-xs font-semibold transition-colors ${isActive ? 'text-primary' : 'text-body hover:text-heading'}`}>
                {tab.label}
              </span>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full transition-colors ${
                  isActive ? 'bg-primary/10 text-primary' : 'bg-border/60 text-muted'
                }`}
              >
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
