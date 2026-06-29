import { Users, FolderKanban, TrendingUp } from 'lucide-react'
import { NavKey } from '../Sidebar'
import { AnimatedBar } from '../team/ui'

interface Dept {
  name: string
  performance: number
  employees: number
  projects: number
  productivity: number
  attendance: number
  avatars: string[]
  bar: string
}

const departments: Dept[] = [
  { name: 'Engineering', performance: 92, employees: 42, projects: 5, productivity: 92, attendance: 97, avatars: ['AK', 'PS', 'RV'], bar: 'bg-primary' },
  { name: 'HR', performance: 88, employees: 16, projects: 3, productivity: 88, attendance: 95, avatars: ['SJ', 'MC'], bar: 'bg-success' },
  { name: 'Finance', performance: 74, employees: 12, projects: 2, productivity: 74, attendance: 93, avatars: ['JC', 'TL'], bar: 'bg-purple' },
  { name: 'Operations', performance: 85, employees: 38, projects: 6, productivity: 85, attendance: 96, avatars: ['DK', 'EV', 'BW'], bar: 'bg-info' },
  { name: 'Sales', performance: 81, employees: 28, projects: 4, productivity: 81, attendance: 94, avatars: ['LM', 'NP'], bar: 'bg-warning' },
  { name: 'IT', performance: 90, employees: 19, projects: 3, productivity: 90, attendance: 98, avatars: ['RT', 'SK'], bar: 'bg-primary' },
]

function Stat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="flex items-center gap-0.5 text-[10px] text-gray-500">
      <Icon className="w-2.5 h-2.5 text-muted" />
      <span className="font-bold text-heading tabular-nums">{value}</span>
      <span className="truncate">{label}</span>
    </div>
  )
}

export function DepartmentOperationsHub({ onNavigate }: { onNavigate: (k: NavKey) => void }) {
  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm p-3">
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-sm font-semibold text-heading">Department Operations Hub</h3>
        <button onClick={() => onNavigate('employee-management')} className="text-[10px] font-semibold text-primary hover:text-primary-hover transition-premium">View All</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {departments.map((d, i) => (
          <button
            key={d.name}
            onClick={() => onNavigate('employee-management')}
            style={{ animationDelay: `${i * 50}ms` }}
            className="animate-slide-up text-left rounded-lg border border-border p-2 bg-background/40 hover:bg-surface hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold text-heading">{d.name}</span>
              <span className="text-[10px] font-semibold text-heading tabular-nums">{d.performance}%</span>
            </div>
            <AnimatedBar pct={d.performance} colorClass={d.bar} heightClass="h-1" delay={i * 60} />

            <div className="grid grid-cols-2 gap-1.5 mt-2 text-[10px]">
              <Stat icon={Users} label="Emp" value={String(d.employees)} />
              <Stat icon={FolderKanban} label="Proj" value={String(d.projects)} />
              <Stat icon={TrendingUp} label="Prod" value={`${d.productivity}%`} />
              <div className="flex items-center gap-0.5 text-gray-500">
                <span className="w-1 h-1 rounded-full bg-success" />
                <span className="font-bold text-heading tabular-nums">{d.attendance}%</span>
              </div>
            </div>

            <div className="flex items-center -space-x-1 mt-1.5">
              {d.avatars.map((a) => (
                <div key={a} className="w-4.5 h-4.5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white text-[8px] font-bold border border-surface">
                  {a}
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
