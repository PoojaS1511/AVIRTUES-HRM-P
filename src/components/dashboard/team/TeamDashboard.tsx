import { useState } from 'react'
import { NavKey } from '../Sidebar'
import { EmploymentType } from './teamData'
import { TeamFilters } from './TeamFilters'
import { TeamKPICards } from './TeamKPICards'
import { EmploymentOverview } from './EmploymentOverview'
import { SiteWorkforceTable } from './SiteWorkforceTable'
import { WorkforceAnalysis } from './WorkforceAnalysis'
import { NeedsAttention } from './NeedsAttention'
import { MonthlyAnalytics } from './MonthlyAnalytics'
import { SiteWorkforceDetails } from './SiteWorkforceDetails'

export function TeamDashboard({ onNavigate }: { onNavigate: (k: NavKey) => void }) {
  const [dateRange, setDateRange] = useState('today')
  const [site, setSite] = useState('all')
  const [empType, setEmpType] = useState<EmploymentType>('all')
  const [search, setSearch] = useState('')
  const [view, setView] = useState<'dashboard' | 'details'>('dashboard')

  return (
    <div className="max-w-[1800px] mx-auto space-y-2">
      <TeamFilters
        dateRange={dateRange}
        onDateRange={setDateRange}
        site={site}
        onSite={setSite}
        empType={empType}
        onEmpType={setEmpType}
        search={search}
        onSearch={setSearch}
      />

      {view === 'details' ? (
        <div className="animate-fade-in">
          <SiteWorkforceDetails empType={empType} onBack={() => setView('dashboard')} onNavigate={onNavigate} />
        </div>
      ) : (
        <div className="space-y-2 animate-fade-in">
          <TeamKPICards empType={empType} onNavigate={onNavigate} />
          <EmploymentOverview empType={empType} onEmpType={setEmpType} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
            <div className="lg:col-span-2">
              <SiteWorkforceTable
                empType={empType}
                search={search}
                siteFilter={site}
                onViewMore={() => setView('details')}
                onNavigate={onNavigate}
              />
            </div>
            <div className="lg:col-span-1">
              <WorkforceAnalysis />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
            <div className="lg:col-span-1">
              <NeedsAttention onNavigate={onNavigate} />
            </div>
            <div className="lg:col-span-2">
              <MonthlyAnalytics />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
