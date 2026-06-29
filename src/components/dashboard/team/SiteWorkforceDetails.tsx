import { useMemo, useState } from 'react'
import { ArrowLeft, Search, ChevronDown, ChevronLeft, ChevronRight, FileSpreadsheet, FileText, FileDown, ArrowUpDown } from 'lucide-react'
import { NavKey } from '../Sidebar'
import { EmploymentType, sites, Site, sitePresent, siteTotal, attendancePct, statusFromPct } from './teamData'
import { StatusBadge } from './ui'
import { exportSites, ColKey, cols, cellValue } from './siteDetailsUtils'

const PAGE_SIZE = 6

export function SiteWorkforceDetails({ empType, onBack, onNavigate }: { empType: EmploymentType; onBack: () => void; onNavigate: (k: NavKey) => void }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [type, setType] = useState<EmploymentType>(empType)
  const [sort, setSort] = useState<{ key: ColKey; dir: 'asc' | 'desc' }>({ key: 'att', dir: 'desc' })
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let rows: Site[] = sites.filter((s) => {
      if (q && !s.name.toLowerCase().includes(q)) return false
      if (status !== 'all' && statusFromPct(attendancePct(s, type)) !== status) return false
      return true
    })
    const dir = sort.dir === 'asc' ? 1 : -1
    rows = [...rows].sort((a, b) =>
      sort.key === 'name'
        ? a.name.localeCompare(b.name) * dir
        : (cellValue(a, sort.key, type) - cellValue(b, sort.key, type)) * dir
    )
    return rows
  }, [search, status, type, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pageCount - 1)
  const rows = filtered.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE)
  const toggleSort = (key: ColKey) => setSort((p) => ({ key, dir: p.key === key && p.dir === 'desc' ? 'asc' : 'desc' }))

  return (
    <div className="max-w-[1800px] mx-auto space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button onClick={onBack} className="p-1.5 rounded-lg border border-border hover:bg-border/40 transition-premium" aria-label="Back">
            <ArrowLeft className="w-4 h-4 text-body" />
          </button>
          <div>
            <h1 className="text-base font-semibold text-heading leading-tight">Site Workforce Details</h1>
            <p className="text-[11px] text-muted">{filtered.length} sites • complete operational breakdown</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => exportSites(filtered, type, 'csv')} className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-border text-body hover:border-primary/40 hover:text-primary transition-premium">
            <FileDown className="w-3.5 h-3.5" /> CSV
          </button>
          <button onClick={() => exportSites(filtered, type, 'excel')} className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-border text-body hover:border-success/50 hover:text-success transition-premium">
            <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
          </button>
          <button onClick={() => window.print()} className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-border text-body hover:border-danger/50 hover:text-danger transition-premium">
            <FileText className="w-3.5 h-3.5" /> PDF
          </button>
        </div>
      </div>

      <div className="bg-surface rounded-xl border border-border shadow-sm">
        <div className="flex flex-col sm:flex-row gap-2 p-3 border-b border-border">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(0) }} placeholder="Search by site" className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-premium" />
          </div>
          <Select value={status} onChange={(v) => { setStatus(v); setPage(0) }} label="Status" options={[['all', 'All Status'], ['Excellent', 'Excellent'], ['Good', 'Good'], ['Watch', 'Watch'], ['Critical', 'Critical']]} />
          <Select value={type} onChange={(v) => setType(v as EmploymentType)} label="Type" options={[['all', 'All Types'], ['permanent', 'Permanent'], ['contract', 'Contract'], ['trainee', 'Trainee'], ['intern', 'Intern']]} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px]">
            <thead className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm">
              <tr className="border-b border-border">
                {cols.map((c) => (
                  <th key={c.key} className={`py-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap ${c.key === 'name' ? 'text-left' : 'text-center'}`}>
                    <button onClick={() => toggleSort(c.key)} className="inline-flex items-center gap-1 hover:text-primary transition-premium">
                      {c.label}<ArrowUpDown className="w-3 h-3 opacity-50" />
                    </button>
                  </th>
                ))}
                <th className="py-2 px-3 text-left text-[11px] font-semibold uppercase tracking-wide text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((site, i) => (
                <tr key={site.id} onClick={() => onNavigate('employee-management')} style={{ animationDelay: `${i * 40}ms` }} className="animate-slide-up cursor-pointer odd:bg-background/40 hover:bg-primary/[0.04] transition-premium border-b border-border/50 last:border-0">
                  {cols.map((c) => (
                    <td key={c.key} className={`py-2 px-3 text-xs whitespace-nowrap tabular-nums ${c.key === 'name' ? 'text-left font-semibold text-heading' : 'text-center text-body'}`}>
                      {c.key === 'att' ? `${cellValue(site, c.key, type)}%` : c.key === 'name' ? site.name : cellValue(site, c.key, type)}
                    </td>
                  ))}
                  <td className="py-2 px-3"><StatusBadge status={statusFromPct(attendancePct(site, type))} /></td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={cols.length + 1} className="py-10 text-center text-xs text-muted">No sites match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-3 py-2.5 border-t border-border">
          <span className="text-[11px] text-muted">Page {current + 1} of {pageCount}</span>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setPage(Math.max(0, current - 1))} disabled={current === 0} className="p-1.5 rounded-lg border border-border text-body disabled:opacity-40 hover:bg-border/40 transition-premium"><ChevronLeft className="w-3.5 h-3.5" /></button>
            <button onClick={() => setPage(Math.min(pageCount - 1, current + 1))} disabled={current >= pageCount - 1} className="p-1.5 rounded-lg border border-border text-body disabled:opacity-40 hover:bg-border/40 transition-premium"><ChevronRight className="w-3.5 h-3.5" /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Select({ value, onChange, label, options }: { value: string; onChange: (v: string) => void; label: string; options: [string, string][] }) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className="appearance-none w-full sm:w-auto pl-3 pr-7 py-1.5 text-xs font-medium rounded-lg border border-border bg-background text-body hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-premium cursor-pointer">
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none" />
    </div>
  )
}
