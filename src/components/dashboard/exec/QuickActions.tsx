import { ComponentType, MouseEvent } from 'react'
import {
  UserPlus, Building2, Users, FileCheck, Wallet, Megaphone, BarChart3, Upload, Settings,
} from 'lucide-react'
import { NavKey } from '../Sidebar'

interface Action {
  label: string
  icon: ComponentType<{ className?: string }>
  tone: string
  nav?: NavKey
}

const actions: Action[] = [
  { label: 'Add Employee', icon: UserPlus, tone: 'bg-primary/10 text-primary', nav: 'employee-management' },
  { label: 'Add Department', icon: Building2, tone: 'bg-info/10 text-info', nav: 'company-setup' },
  { label: 'Create Team', icon: Users, tone: 'bg-success/10 text-success', nav: 'employee-management' },
  { label: 'Approve Requests', icon: FileCheck, tone: 'bg-warning/10 text-warning', nav: 'leave-attendance' },
  { label: 'Run Payroll', icon: Wallet, tone: 'bg-purple/10 text-purple', nav: 'employment' },
  { label: 'Send Announcement', icon: Megaphone, tone: 'bg-primary/10 text-primary' },
  { label: 'Generate Reports', icon: BarChart3, tone: 'bg-info/10 text-info' },
  { label: 'Import Employees', icon: Upload, tone: 'bg-success/10 text-success', nav: 'employee-management' },
  { label: 'Settings', icon: Settings, tone: 'bg-gray-100 text-gray-600', nav: 'settings' },
]

function ripple(e: MouseEvent<HTMLButtonElement>) {
  const target = e.currentTarget
  const circle = document.createElement('span')
  const d = Math.max(target.clientWidth, target.clientHeight)
  const rect = target.getBoundingClientRect()
  circle.style.width = circle.style.height = `${d}px`
  circle.style.left = `${e.clientX - rect.left - d / 2}px`
  circle.style.top = `${e.clientY - rect.top - d / 2}px`
  circle.className = 'ripple-span text-primary'
  target.appendChild(circle)
  setTimeout(() => circle.remove(), 600)
}

export function QuickActions({ onNavigate }: { onNavigate: (k: NavKey) => void }) {
  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm p-3">
      <h3 className="text-sm font-semibold text-heading mb-2">Quick Actions</h3>
      <div className="grid grid-cols-3 gap-2">
        {actions.map((a, i) => (
          <button
            key={a.label}
            onClick={(e) => {
              ripple(e)
              if (a.nav) onNavigate(a.nav)
            }}
            style={{ animationDelay: `${i * 40}ms` }}
            className="animate-slide-up relative overflow-hidden flex flex-col items-center justify-center gap-1 p-2 rounded-lg border border-border bg-background/40 hover:bg-surface hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${a.tone}`}>
              <a.icon className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-semibold text-heading text-center leading-tight">{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
