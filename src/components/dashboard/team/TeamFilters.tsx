import { Calendar, MapPin, Briefcase, Search, ChevronDown } from 'lucide-react'
import { EmploymentType, sites } from './teamData'

interface TeamFiltersProps {
  dateRange: string
  onDateRange: (v: string) => void
  site: string
  onSite: (v: string) => void
  empType: EmploymentType
  onEmpType: (v: EmploymentType) => void
  search: string
  onSearch: (v: string) => void
}

const selectClass =
  'appearance-none w-full pl-8 pr-7 py-1.5 text-xs font-medium rounded-lg border border-border bg-surface text-body hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-premium cursor-pointer'

function FieldIcon({ icon: Icon }: { icon: typeof Calendar }) {
  return <Icon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none" />
}

export function TeamFilters({
  dateRange, onDateRange, site, onSite, empType, onEmpType, search, onSearch,
}: TeamFiltersProps) {
  return (
    <div className="sticky top-0 z-30 -mx-3 px-3 py-2.5 bg-background/85 backdrop-blur-md border-b border-border/70">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-base font-semibold text-heading leading-tight">Team Dashboard</h1>
          <p className="text-[11px] text-muted">Monitor today's workforce operations across all project sites.</p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end">
          <div className="relative">
            <FieldIcon icon={Calendar} />
            <select value={dateRange} onChange={(e) => onDateRange(e.target.value)} className={selectClass} aria-label="Date range">
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none" />
          </div>

          <div className="relative">
            <FieldIcon icon={MapPin} />
            <select value={site} onChange={(e) => onSite(e.target.value)} className={selectClass} aria-label="Site">
              <option value="all">All Sites</option>
              {sites.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none" />
          </div>

          <div className="relative">
            <FieldIcon icon={Briefcase} />
            <select value={empType} onChange={(e) => onEmpType(e.target.value as EmploymentType)} className={selectClass} aria-label="Employment type">
              <option value="all">All Types</option>
              <option value="permanent">Permanent</option>
              <option value="contract">Contract</option>
              <option value="trainee">Trainee</option>
              <option value="intern">Intern</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none" />
          </div>

          <div className="relative col-span-2 sm:col-span-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none" />
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              type="text"
              placeholder="Search employee / site"
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-border bg-surface placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-premium"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
