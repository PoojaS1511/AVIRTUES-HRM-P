import { Eye } from 'lucide-react'
import { NavKey } from '../Sidebar'

type Status = 'Active' | 'Probation' | 'Onboarding' | 'Exit Process'

interface Row {
  name: string
  dept: string
  role: string
  status: Status
  joinDate: string
  manager: string
  avatar: string
}

const rows: Row[] = [
  { name: 'Arun Kumar', dept: 'Engineering', role: 'Frontend Developer', status: 'Onboarding', joinDate: 'Jun 15, 2026', manager: 'Priya Sharma', avatar: 'AK' },
  { name: 'Priya Sharma', dept: 'HR', role: 'Talent Acquisition', status: 'Active', joinDate: 'May 10, 2026', manager: 'Adrian S.', avatar: 'PS' },
  { name: 'Rahul Vance', dept: 'Design', role: 'UI/UX Designer', status: 'Probation', joinDate: 'Apr 01, 2026', manager: 'Elena Vance', avatar: 'RV' },
  { name: 'Sara Johnson', dept: 'Finance', role: 'Accountant', status: 'Active', joinDate: 'Mar 22, 2026', manager: 'James C.', avatar: 'SJ' },
  { name: 'Michael Chen', dept: 'Operations', role: 'Ops Analyst', status: 'Exit Process', joinDate: 'Feb 08, 2026', manager: 'Ben Wright', avatar: 'MC' },
]

const statusChip: Record<Status, string> = {
  Active: 'bg-success/10 text-success',
  Probation: 'bg-warning/10 text-warning',
  Onboarding: 'bg-info/10 text-info',
  'Exit Process': 'bg-danger/10 text-danger',
}

const th = 'text-left py-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-gray-500 whitespace-nowrap'

export function EmployeeLifecycle({ onNavigate }: { onNavigate: (k: NavKey) => void }) {
  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <h3 className="text-sm font-semibold text-heading">Employee Lifecycle & Status</h3>
        <button onClick={() => onNavigate('employee-management')} className="text-[10px] font-semibold text-primary hover:text-primary-hover transition-premium">View All →</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm">
            <tr className="border-b border-border">
              <th className={th}>Employee</th>
              <th className={th}>Department</th>
              <th className={th}>Role</th>
              <th className={th}>Status</th>
              <th className={th}>Join Date</th>
              <th className={th}>Manager</th>
              <th className={`${th} text-center`}>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr
                key={r.name}
                style={{ animationDelay: `${i * 50}ms` }}
                className="animate-slide-up odd:bg-background/40 hover:bg-primary/[0.04] transition-premium border-b border-border/50 last:border-0"
              >
                <td className="py-1.5 px-2 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white font-bold text-[8px] flex-shrink-0">{r.avatar}</div>
                    <span className="text-[9px] font-semibold text-heading">{r.name}</span>
                  </div>
                </td>
                <td className="py-1.5 px-2 text-[11px] text-body whitespace-nowrap">{r.dept}</td>
                <td className="py-1.5 px-2 text-[11px] text-body whitespace-nowrap">{r.role}</td>
                <td className="py-1.5 px-2 whitespace-nowrap">
                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-semibold ${statusChip[r.status]}`}>{r.status}</span>
                </td>
                <td className="py-1.5 px-2 text-[10px] text-muted whitespace-nowrap">{r.joinDate}</td>
                <td className="py-1.5 px-2 text-[11px] text-body whitespace-nowrap">{r.manager}</td>
                <td className="py-1.5 px-2 text-center">
                  <button
                    onClick={() => onNavigate('employee-management')}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-lg border border-border text-muted hover:text-primary hover:border-primary/40 transition-premium"
                    aria-label={`View ${r.name}`}
                  >
                    <Eye className="w-3 h-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
