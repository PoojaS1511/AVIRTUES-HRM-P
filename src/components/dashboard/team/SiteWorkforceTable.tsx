import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpDown, Building2 } from 'lucide-react'
import { NavKey } from '../Sidebar'
import {
  EmploymentType, Site, sites, sitePresent, siteTotal, attendancePct, statusFromPct, statusStyles,
} from './teamData'
import { AnimatedBar, StatusBadge } from './ui'

type SortKey = 'workforce' | 'name' | 'attendance'

interface Props {
  empType: EmploymentType
  search: string
  siteFilter: string
  onViewMore: () => void
  onNavigate: (k: NavKey) => void
}

const typeCols: { key: 'permanent' | 'contract' | 'trainee' | 'intern'; label: string }[] = [
  { key: 'permanent', label: 'Permanent' },
  { key: 'contract', label: 'Contract' },
  { key: 'trainee', label: 'Trainee' },
  { key: 'intern', label: 'Intern' },
]

export function SiteWorkforceTable({ empType, search, siteFilter, onViewMore, onNavigate }: Props) {
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'workforce', dir: 'desc' })

  const rows = useMemo(() => {
    let base: Site[] = [...sites].sort((a, b) => siteTotal(b) - siteTotal(a)).slice(0, 5)
    if (siteFilter !== 'all') base = sites.filter((s) => s.id === siteFilter)
    const q = search.trim().toLowerCase()
    if (q) base = base.filter((s) => s.name.toLowerCase().includes(q))
    const dir = sort.dir === 'asc' ? 1 : -1
    return [...base].sort((a, b) => {
      if (sort.key === 'name') return a.name.localeCompare(b.name) * dir
      if (sort.key === 'attendance') return (attendancePct(a, empType) - attendancePct(b, empType)) * dir
      return (siteTotal(a) - siteTotal(b)) * dir
    })
  }, [empType, search, siteFilter, sort])

  const toggleSort = (key: SortKey) =>
    setSort((p) => ({ key, dir: p.key === key && p.dir === 'desc' ? 'asc' : 'desc' }))

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div>
          <h3 className="text-base font-semibold text-heading">Site-wise Workforce Today</h3>
          <p className="text-[11px] text-muted">Top sites by total workforce</p>
        </div>
        <button
          onClick={onViewMore}
          className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover transition-premium group"
        >
          View More
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm">
            <tr className="border-b border-border">
              <Th onClick={() => toggleSort('name')}>Site</Th>
              <Th onClick={() => toggleSort('attendance')}>Attendance</Th>
              {typeCols.map((c) => (
                <th key={c.key} className="hidden lg:table-cell text-center py-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap">
                  {c.label}
                </th>
              ))}
              <th className="text-left py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-gray-500">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((site, i) => {
              const pct = attendancePct(site, empType)
              const status = statusFromPct(pct)
              return (
                <tr
                  key={site.id}
                  onClick={() => onNavigate('employee-management')}
                  style={{ animationDelay: `${i * 60}ms` }}
                  className="animate-slide-up cursor-pointer odd:bg-background/40 hover:bg-primary/[0.04] transition-premium border-b border-border/50 last:border-0"
                >
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-xs font-semibold text-heading">{site.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-2 min-w-[150px]">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-heading tabular-nums">
                        {sitePresent(site, empType)} / {siteTotal(site, empType)}
                      </span>
                      <span className="text-[10px] font-medium text-muted tabular-nums">{pct}%</span>
                    </div>
                    <AnimatedBar pct={pct} colorClass={statusStyles[status].dot} delay={i * 60} />
                  </td>
                  {typeCols.map((c) => (
                    <td key={c.key} className="hidden lg:table-cell py-2.5 px-2 text-center text-xs text-body tabular-nums">
                      <span className="font-semibold text-heading">{site[c.key].present}</span>
                      <span className="text-muted"> / {site[c.key].total}</span>
                    </td>
                  ))}
                  <td className="py-2.5 px-3"><StatusBadge status={status} /></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Th({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <th className="text-left py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap">
      <button onClick={onClick} className="inline-flex items-center gap-1 hover:text-primary transition-premium">
        {children}
        <ArrowUpDown className="w-3 h-3 opacity-50" />
      </button>
    </th>
  )
}
