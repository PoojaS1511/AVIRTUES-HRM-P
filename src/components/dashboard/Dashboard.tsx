import { useState } from 'react'
import { Construction } from 'lucide-react'
import { Header } from './Header'
import { Sidebar, NavKey } from './Sidebar'
import { MyDashboard } from './exec/MyDashboard'
import { TeamDashboard } from './team/TeamDashboard'

interface DashboardProps {
  onLogout: () => void
}

const moduleTitles: Partial<Record<NavKey, string>> = {
  'company-setup': 'Company Setup',
  master: 'Master',
  'employee-management': 'Employee Management',
  employment: 'Employment',
  'leave-attendance': 'Leave & Attendance',
  project: 'Project',
  'location-assignment': 'Location Assignment',
  settings: 'Settings',
}

function ModulePlaceholder({ title }: { title: string }) {
  return (
    <div className="max-w-[1800px] mx-auto">
      <div className="bg-surface rounded-xl border border-border shadow-sm p-10 flex flex-col items-center justify-center text-center min-h-[60vh]">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
          <Construction className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-base font-semibold text-heading">{title}</h2>
        <p className="text-xs text-muted mt-1 max-w-sm">
          This module is coming soon. Use the Dashboard menu to explore My Dashboard and Team Dashboard.
        </p>
      </div>
    </div>
  )
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeKey, setActiveKey] = useState<NavKey>('my-dashboard')

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeKey={activeKey}
        onNavigate={setActiveKey}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)} onLogout={onLogout} />

        <main className="flex-1 overflow-y-auto p-3">
          <div key={activeKey} className="animate-fade-in">
            {activeKey === 'team-dashboard' ? (
              <TeamDashboard onNavigate={setActiveKey} />
            ) : activeKey === 'my-dashboard' ? (
              <MyDashboard onNavigate={setActiveKey} />
            ) : (
              <ModulePlaceholder title={moduleTitles[activeKey] ?? 'Module'} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
