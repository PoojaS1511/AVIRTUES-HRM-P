import { useState, useRef, useEffect } from 'react'
import { Search, Bell, ChevronDown, Menu, LogOut, User, Settings, HelpCircle, Keyboard } from 'lucide-react'
import { Modal } from '../ui/Modal'

interface HeaderProps {
  onSidebarToggle: () => void
  onLogout: () => void
}

export function Header({ onSidebarToggle, onLogout }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [searchExpanded, setSearchExpanded] = useState(false)
  
  const mobileInputRef = useRef<HTMLInputElement>(null)

  // Keyboard navigation & overlays dismissal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotifications(false)
        setShowProfile(false)
        setSearchExpanded(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="h-14 bg-surface border-b border-border sticky top-0 z-40 shadow-sm backdrop-blur-sm bg-surface/95">
      <div className="h-full px-3.5 flex items-center justify-between relative">
        
        {/* Left Side: Toggle and Desktop Search */}
        <div className="flex items-center gap-3.5 flex-1 min-w-0">
          {/* Hamburger Menu Toggle - Always Visible */}
          <button
            onClick={onSidebarToggle}
            className="p-1.5 rounded-lg hover:bg-border/50 transition-premium flex items-center justify-center focus-ring"
            aria-label="Toggle sidebar panel"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5 text-body" />
          </button>
          
          {/* Desktop Search Input - ≥768px (md) */}
          <div className="hidden md:block w-full max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="Search employees, departments, projects, payroll..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-border bg-background placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-premium"
              />
            </div>
          </div>
        </div>
        
        {/* Right Side Actions */}
        <div className="flex items-center gap-1.5">
          {/* Mobile Search Trigger Button - <768px (md) */}
          <button
            onClick={() => {
              setSearchExpanded(true)
              setTimeout(() => {
                mobileInputRef.current?.focus()
              }, 50)
            }}
            className="p-1.5 rounded-lg hover:bg-border/50 transition-premium md:hidden focus-ring"
            aria-label="Activate search bar overlay"
          >
            <Search className="w-5 h-5 text-body" />
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications)
                setShowProfile(false)
              }}
              className="relative p-1.5 rounded-lg hover:bg-border/50 transition-premium focus-ring"
              aria-label="Open notifications dropdown"
              aria-haspopup="menu"
              aria-expanded={showNotifications}
            >
              <Bell className="w-5 h-5 text-body" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-danger rounded-full" />
            </button>
            
            {showNotifications && (
              <div 
                className="absolute right-0 top-full mt-2 w-[320px] max-w-[320px] bg-surface rounded-xl border border-border shadow-lg animate-dropdown z-50 overflow-hidden"
                role="menu"
                aria-label="Notification center notifications list"
              >
                <div className="px-3 py-2 border-b border-border flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-heading">Notifications</h3>
                </div>
                
                <div className="max-h-[220px] overflow-y-auto divide-y divide-border/60">
                  {[
                    { icon: Bell, title: 'New Leave Request', desc: 'Sarah Johnson requested 2 days leave', time: '2 min ago' },
                    { icon: Bell, title: 'Attendance Updated', desc: 'Team attendance for today is complete', time: '15 min ago' },
                    { icon: Bell, title: 'Payroll Generated', desc: 'October 2024 payroll is ready', time: '1 hour ago' },
                    { icon: Bell, title: 'Birthday Reminder', desc: 'Michael Chen has a birthday tomorrow', time: '2 hours ago' },
                  ].map((notif, i) => (
                    <div 
                      key={i} 
                      className="px-3 py-1.5 hover:bg-border/30 transition-premium cursor-pointer flex items-start gap-2.5"
                      role="menuitem"
                    >
                      <div className="w-5.5 h-5.5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <notif.icon className="w-3 h-3 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <p className="text-sm font-semibold text-heading truncate">{notif.title}</p>
                          <span className="text-xs text-muted flex-shrink-0">{notif.time}</span>
                        </div>
                        <p className="text-sm text-gray-500 leading-5 break-words">{notif.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="px-2.5 py-1.5 border-t border-border bg-background/50">
                  <button className="w-full text-center text-xs text-primary hover:text-primary-hover font-medium transition-premium">
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfile(!showProfile)
                setShowNotifications(false)
              }}
              className="flex items-center gap-2 pl-3 border-l border-border hover:opacity-85 transition-premium focus-ring"
              aria-label="User account features option menu"
              aria-haspopup="menu"
              aria-expanded={showProfile}
            >
              <div className="hidden md:block text-right">
                <p className="text-xs font-semibold text-heading leading-tighter">Adrian S.</p>
                <p className="text-[10px] text-muted">Admin role</p>
              </div>
              <div className="w-7.5 h-7.5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white font-semibold text-xs shadow-sm">
                AS
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-muted hidden lg:block" />
            </button>
            
            {showProfile && (
              <div 
                className="absolute right-0 top-full mt-2 w-48 bg-surface rounded-xl border border-border shadow-lg animate-dropdown z-50 overflow-hidden"
                role="menu"
                aria-label="User Actions dropdown"
              >
                <div className="px-3.5 py-2 border-b border-border bg-background/30">
                  <p className="text-xs font-semibold text-heading truncate">Adrian S.</p>
                  <p className="text-[11px] text-muted truncate">adrian.s@avirtues.com</p>
                </div>
                <div className="py-1">
                  {[
                    { icon: User, label: 'My profile' },
                    { icon: Settings, label: 'Settings' },
                    { icon: HelpCircle, label: 'Help support' },
                  ].map((item, i) => (
                    <button
                      key={i}
                      className="w-full flex items-center gap-2.5 px-3 py-1.5 text-xs text-body hover:bg-border/30 transition-premium text-left"
                      role="menuitem"
                    >
                      <item.icon className="w-3.5 h-3.5 text-muted" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
                <div className="p-2 border-t border-border bg-background/30">
                  <button 
                    onClick={() => {
                      setShowProfile(false)
                      setShowLogoutModal(true)
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-1.5 text-xs text-danger hover:bg-danger/10 rounded-lg transition-premium text-left"
                    role="menuitem"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setShowNotifications(false)
              setShowProfile(false)
              setShowLogoutModal(true)
            }}
            className="flex items-center gap-1.5 rounded-lg border border-border bg-background/70 px-2.5 py-1.5 text-xs font-semibold text-danger hover:bg-danger/10 transition-premium focus-ring"
            aria-label="Logout"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
      
      {/* Mobile Search Overlay Panel (<768px input container) */}
      {searchExpanded && (
        <>
          {/* Dim Backdrop for searching */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
            onClick={() => setSearchExpanded(false)}
            role="presentation"
          />
          
          <div 
            className="absolute inset-0 bg-surface z-50 px-3.5 flex items-center gap-3 animate-dropdown border-b border-border md:hidden"
            role="dialog"
            aria-label="Responsive search popup overlay"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                ref={mobileInputRef}
                type="text"
                placeholder="Search everything..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-border bg-background placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-premium"
              />
            </div>
            
            <button
              onClick={() => setSearchExpanded(false)}
              className="text-xs font-semibold text-primary hover:bg-primary/5 px-2 py-1.5 rounded-lg transition-premium"
              aria-label="Close search overlay"
            >
              Cancel
            </button>
          </div>
        </>
      )}
      
      {/* Logout Confirmation Modal Dialog */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Confirm Logout"
      >
        <p className="text-xs text-body mb-4">Are you sure you want to log out from this session?</p>
        <div className="flex gap-2">
          <button
            onClick={() => setShowLogoutModal(false)}
            className="flex-1 py-1.5 px-3 rounded-lg border border-border text-xs text-body font-medium hover:bg-border/60 transition-premium focus-ring"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              setShowLogoutModal(false)
              onLogout()
            }}
            className="flex-1 py-1.5 px-3 rounded-lg bg-danger text-white text-xs font-semibold hover:bg-danger/90 transition-premium focus-ring"
          >
            Logout
          </button>
        </div>
      </Modal>
    </header>
  )
}
