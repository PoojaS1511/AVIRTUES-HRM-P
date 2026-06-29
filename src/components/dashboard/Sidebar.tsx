import { useState, useEffect, ComponentType } from 'react'
import { ChevronDown, LayoutGrid, Users, Building2, Database, Briefcase, CalendarCheck, FolderKanban, MapPin, Settings, X } from 'lucide-react'

export type NavKey =
  | 'my-dashboard' | 'team-dashboard' | 'company-setup' | 'master'
  | 'employee-management' | 'employment' | 'leave-attendance'
  | 'project' | 'location-assignment' | 'settings'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  activeKey: NavKey
  onNavigate: (key: NavKey) => void
}

export function Sidebar({ collapsed, onToggle, activeKey, onNavigate }: SidebarProps) {
  const [dashboardExpanded, setDashboardExpanded] = useState(() => {
    const stored = localStorage.getItem('sidebar:dashboardExpanded')
    return stored === null ? true : stored === 'true'
  })
  const [projectExpanded, setProjectExpanded] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    localStorage.setItem('sidebar:dashboardExpanded', String(dashboardExpanded))
  }, [dashboardExpanded])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Lock body scroll under mobile drawer mode
  useEffect(() => {
    if (isMobile && !collapsed) {
      document.body.classList.add('overflow-hidden')
    } else {
      document.body.classList.remove('overflow-hidden')
    }
    return () => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [collapsed, isMobile])

  // ESC key keydown listener for mobile overlay drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobile && !collapsed) {
        onToggle()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [collapsed, isMobile, onToggle])

  const dashboardChildren: { key: NavKey; label: string }[] = [
    { key: 'my-dashboard', label: 'My Dashboard' },
    { key: 'team-dashboard', label: 'Team Dashboard' },
  ]

  const navItems: { key: NavKey; label: string; icon: ComponentType<{ className?: string }> }[] = [
    { key: 'project', label: 'Project', icon: FolderKanban },
    { key: 'company-setup', label: 'Company Setup', icon: Building2 },
    { key: 'master', label: 'Master', icon: Database },
    { key: 'employee-management', label: 'Employee Management', icon: Users },
    { key: 'employment', label: 'Employment', icon: Briefcase },
    { key: 'leave-attendance', label: 'Leave & Attendance', icon: CalendarCheck },
    { key: 'location-assignment', label: 'Location Assignment', icon: MapPin },
  ]

  const projectChildren = [
    { key: 'project' as NavKey, label: 'Alpha Project' },
    { key: 'project' as NavKey, label: 'HR Portal' },
    { key: 'project' as NavKey, label: 'Operations Rollout' },
  ]

  const handleNavigate = (key: NavKey) => {
    onNavigate(key)
    if (isMobile) onToggle()
  }

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {!collapsed && isMobile && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-200"
          onClick={onToggle}
          role="presentation"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
          bg-surface border-r border-border flex flex-col
          transition-all duration-200 ease-in-out
          ${isMobile
            ? `fixed top-0 left-0 h-screen z-50 w-[280px] shadow-2xl rounded-r-xl ${collapsed ? '-translate-x-full' : 'translate-x-0'} transition-transform duration-250 ease-out`
            : `${collapsed ? 'w-0 overflow-hidden border-none' : 'w-[240px] flex-shrink-0 sticky top-0 h-screen z-20'}`
          }
        `}
        style={!isMobile && collapsed ? { display: 'none' } : undefined}
      >
        <div className={`h-full flex flex-col ${isMobile ? 'w-[280px]' : 'w-[240px]'}`}>
          {/* Mobile Close Button */}
          {isMobile && (
            <button
              onClick={onToggle}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-border/50 transition-premium"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4 text-body" />
            </button>
          )}

          {/* Brand Panel */}
          <div className="p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center shadow-md flex-shrink-0">
              <span className="text-white font-bold text-base">S</span>
            </div>
            {!collapsed && (
              <span className="text-lg font-bold text-heading">AVIRTUES
                HRM</span>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
            {/* Dashboard collapsible parent */}
            <div>
              <button
                onClick={() => setDashboardExpanded(!dashboardExpanded)}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-border/50 transition-premium"
                aria-expanded={dashboardExpanded}
                aria-label="Toggle dashboard menu"
              >
                <div className="flex items-center gap-2.5">
                  <LayoutGrid className="w-4.5 h-4.5 text-primary flex-shrink-0" />
                  {!collapsed && <span className="text-xs font-semibold text-body">Dashboard</span>}
                </div>
                {!collapsed && (
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-muted transition-transform duration-200 ${dashboardExpanded ? 'rotate-0' : '-rotate-90'}`}
                  />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${dashboardExpanded && !collapsed ? 'max-h-40 opacity-100 mt-1' : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="ml-4 pl-3 border-l border-border space-y-0.5">
                  {dashboardChildren.map((child) => {
                    const isActive = activeKey === child.key
                    return (
                      <button
                        key={child.key}
                        onClick={() => handleNavigate(child.key)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-premium ${isActive
                            ? 'bg-primary/10 text-primary font-semibold'
                            : 'text-body font-medium hover:bg-border/40 hover:text-primary'
                          }`}
                      >
                        {child.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Top-level modules */}
            <div className="pt-1 space-y-0.5">
              {navItems.map((item) => {
                const isActive = activeKey === item.key
                if (item.key === 'project') {
                  return (
                    <div key={item.key} className="space-y-0.5">
                      <button
                        onClick={() => setProjectExpanded(!projectExpanded)}
                        className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg transition-premium ${isActive
                            ? 'bg-primary/10 text-primary border-l-2 border-primary'
                            : 'text-body hover:bg-border/50'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <item.icon className="w-4.5 h-4.5 flex-shrink-0" />
                          {!collapsed && <span className="text-xs font-semibold whitespace-nowrap">{item.label}</span>}
                        </div>
                        {!collapsed && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-muted transition-transform duration-200 ${projectExpanded ? 'rotate-0' : '-rotate-90'}`}
                          />
                        )}
                      </button>
                      {!collapsed && (
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${projectExpanded ? 'max-h-40 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                          <div className="ml-4 space-y-0.5 border-l border-border pl-3">
                            {projectChildren.map((child) => (
                              <button
                                key={`${child.key}-${child.label}`}
                                onClick={() => handleNavigate(child.key)}
                                className="w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-body hover:bg-border/40 hover:text-primary transition-premium"
                              >
                                {child.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <button
                    key={item.key}
                    onClick={() => handleNavigate(item.key)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-premium ${isActive
                        ? 'bg-primary/10 text-primary border-l-2 border-primary'
                        : 'text-body hover:bg-border/50'
                      }`}
                  >
                    <item.icon className="w-4.5 h-4.5 flex-shrink-0" />
                    {!collapsed && <span className="text-xs font-semibold whitespace-nowrap">{item.label}</span>}
                  </button>
                )
              })}
            </div>
          </nav>

          {/* Settings at Bottom */}
          <div className="p-2.5 border-t border-border">
            <button
              onClick={() => handleNavigate('settings')}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-premium ${activeKey === 'settings'
                  ? 'bg-primary/10 text-primary border-l-2 border-primary'
                  : 'text-body hover:bg-border/50'
                }`}
            >
              <Settings className="w-4.5 h-4.5 flex-shrink-0" />
              {!collapsed && <span className="text-xs font-semibold">Settings</span>}
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
