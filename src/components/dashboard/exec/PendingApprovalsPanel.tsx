import { useState } from 'react'
import { Check, X, Eye } from 'lucide-react'

type Tab = 'Leave' | 'Attendance' | 'Employment' | 'Overtime' | 'Travel' | 'Resignation'
type Priority = 'High' | 'Medium' | 'Low'

interface Item {
  id: string
  name: string
  request: string
  priority: Priority
  date: string
  avatar: string
}

const tabs: Tab[] = ['Leave', 'Attendance', 'Employment', 'Overtime', 'Travel', 'Resignation']

const seed: Record<Tab, Item[]> = {
  Leave: [
    { id: 'l1', name: 'Sarah Johnson', request: 'Casual Leave · 2 Days', priority: 'Medium', date: 'Jun 28', avatar: 'SJ' },
    { id: 'l2', name: 'Michael Chen', request: 'Medical Leave · 1 Day', priority: 'High', date: 'Jun 27', avatar: 'MC' },
    { id: 'l3', name: 'Emily Davis', request: 'Sick Leave · 3 Days', priority: 'Low', date: 'Jun 26', avatar: 'ED' },
  ],
  Attendance: [
    { id: 'a1', name: 'Rahul Vance', request: 'Regularize · Missed Punch', priority: 'Medium', date: 'Jun 28', avatar: 'RV' },
    { id: 'a2', name: 'Lara Mendes', request: 'WFH Approval · 1 Day', priority: 'Low', date: 'Jun 27', avatar: 'LM' },
  ],
  Employment: [
    { id: 'e1', name: 'Arun Kumar', request: 'Confirmation · Probation End', priority: 'High', date: 'Jun 25', avatar: 'AK' },
  ],
  Overtime: [
    { id: 'o1', name: 'David Kim', request: 'Overtime · 4 Hours', priority: 'Medium', date: 'Jun 28', avatar: 'DK' },
    { id: 'o2', name: 'Sara Khan', request: 'Overtime · 2 Hours', priority: 'Low', date: 'Jun 27', avatar: 'SK' },
  ],
  Travel: [
    { id: 't1', name: 'Ben Wright', request: 'Travel · Client Visit', priority: 'Medium', date: 'Jun 29', avatar: 'BW' },
  ],
  Resignation: [
    { id: 'r1', name: 'Michael Chen', request: 'Resignation · 60 Days Notice', priority: 'High', date: 'Jun 20', avatar: 'MC' },
  ],
}

const priorityChip: Record<Priority, string> = {
  High: 'bg-danger/10 text-danger',
  Medium: 'bg-warning/10 text-warning',
  Low: 'bg-info/10 text-info',
}

export function PendingApprovalsPanel() {
  const [active, setActive] = useState<Tab>('Leave')
  const [items, setItems] = useState(seed)

  const dismiss = (tab: Tab, id: string) =>
    setItems((p) => ({ ...p, [tab]: p[tab].filter((x) => x.id !== id) }))

  const list = items[active]

  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm h-full flex flex-col">
      <div className="px-3 py-2 border-b border-border">
        <h3 className="text-sm font-semibold text-heading mb-1.5">Pending Approvals</h3>
        <div className="flex gap-1 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold whitespace-nowrap transition-premium ${
                active === tab ? 'bg-primary text-white shadow-sm' : 'bg-background text-body hover:bg-border/50'
              }`}
            >
              {tab}
              {items[tab].length > 0 && (
                <span className={`ml-0.5 ${active === tab ? 'text-white/80' : 'text-muted'}`}>({items[tab].length})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="p-2 space-y-1.5 flex-1 overflow-y-auto max-h-[320px]">
        {list.length === 0 && (
          <div className="py-8 text-center text-[11px] text-muted">No pending {active.toLowerCase()} approvals 🎉</div>
        )}
        {list.map((item) => (
          <div key={item.id} className="animate-slide-up p-2 bg-background/40 rounded-lg border border-border">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white font-bold text-[8px] flex-shrink-0">{item.avatar}</div>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-semibold text-heading truncate">{item.name}</p>
                <p className="text-[9px] text-muted truncate">{item.request}</p>
              </div>
              <span className={`px-1 py-0 rounded text-[10px] font-semibold whitespace-nowrap ${priorityChip[item.priority]}`}>{item.priority}</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] text-muted">{item.date}</span>
              <div className="flex items-center gap-1">
                <button className="p-1 rounded-lg border border-border text-muted hover:text-primary hover:border-primary/40 transition-premium" aria-label="Quick view"><Eye className="w-3 h-3" /></button>
                <button onClick={() => dismiss(active, item.id)} className="flex items-center gap-0.5 py-0.5 px-1.5 rounded-lg bg-success text-white text-[10px] font-semibold hover:bg-success/90 transition-premium"><Check className="w-2.5 h-2.5" />Approve</button>
                <button onClick={() => dismiss(active, item.id)} className="flex items-center gap-0.5 py-0.5 px-1.5 rounded-lg bg-danger text-white text-[10px] font-semibold hover:bg-danger/90 transition-premium"><X className="w-2.5 h-2.5" />Reject</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
