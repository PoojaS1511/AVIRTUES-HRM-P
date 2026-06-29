import { NavKey } from '../Sidebar'
import { WelcomeHeader } from './WelcomeHeader'
import { ExecKPICards } from './ExecKPICards'
import { CompanyOperationsAnalytics } from './CompanyOperationsAnalytics'
import { AIInsights } from './AIInsights'
import { DepartmentOperationsHub } from './DepartmentOperationsHub'
import { EmployeeLifecycle } from './EmployeeLifecycle'
import { PendingApprovalsPanel } from './PendingApprovalsPanel'
import { QuickActions } from './QuickActions'
import { SmartCalendar } from './SmartCalendar'

export function MyDashboard({ onNavigate }: { onNavigate: (k: NavKey) => void }) {
  return (
    <div className="max-w-[1800px] mx-auto space-y-2">
      <WelcomeHeader />
      <ExecKPICards onNavigate={onNavigate} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
        <div className="lg:col-span-2">
          <CompanyOperationsAnalytics />
        </div>
        <div className="lg:col-span-1">
          <AIInsights />
        </div>
      </div>

      <DepartmentOperationsHub onNavigate={onNavigate} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
        <div className="lg:col-span-2">
          <EmployeeLifecycle onNavigate={onNavigate} />
        </div>
        <div className="lg:col-span-1">
          <PendingApprovalsPanel />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
        <div className="lg:col-span-1">
          <QuickActions onNavigate={onNavigate} />
        </div>
        <div className="lg:col-span-2">
          <SmartCalendar />
        </div>
      </div>
    </div>
  )
}
