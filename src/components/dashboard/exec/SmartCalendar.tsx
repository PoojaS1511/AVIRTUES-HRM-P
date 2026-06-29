import { ComponentType, useState } from 'react'
import { Cake, Award, Palmtree, GraduationCap, Briefcase, PartyPopper, Building2, ChevronLeft, ChevronRight } from 'lucide-react'

type EvType = 'birthday' | 'anniversary' | 'leave' | 'training' | 'interview' | 'holiday' | 'event'
interface Evt { day: number; type: EvType; title: string }

const meta: Record<EvType, { icon: ComponentType<{ className?: string }>; color: string; label: string }> = {
  birthday: { icon: Cake, color: 'text-pink-500 bg-pink-50', label: 'Birthday' },
  anniversary: { icon: Award, color: 'text-amber-500 bg-amber-50', label: 'Anniversary' },
  leave: { icon: Palmtree, color: 'text-info bg-info/10', label: 'On Leave' },
  training: { icon: GraduationCap, color: 'text-purple bg-purple/10', label: 'Training' },
  interview: { icon: Briefcase, color: 'text-primary bg-primary/10', label: 'Interview' },
  holiday: { icon: PartyPopper, color: 'text-danger bg-danger/10', label: 'Holiday' },
  event: { icon: Building2, color: 'text-success bg-success/10', label: 'Company Event' },
}

const WD = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export function SmartCalendar() {
  const today = new Date()
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selected, setSelected] = useState(today.getDate())

  const year = view.getFullYear()
  const month = view.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth()
  const dim = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
  const cur = today.getDate()
  const clamp = (d: number) => Math.min(dim, Math.max(1, d))

  const events: Evt[] = [
    { day: cur, type: 'birthday', title: "Michael Chen's Birthday" },
    { day: cur, type: 'interview', title: 'Interview · Frontend Candidate' },
    { day: cur, type: 'leave', title: '4 Employees On Leave' },
    { day: clamp(cur + 1), type: 'anniversary', title: 'Priya Sharma · 3 Years' },
    { day: clamp(cur + 2), type: 'training', title: 'Advanced React Workshop' },
    { day: clamp(cur + 3), type: 'holiday', title: 'Public Holiday · Founders Day' },
    { day: clamp(cur + 5), type: 'event', title: 'Company Townhall' },
  ]
  const eventDays = new Set(isCurrentMonth ? events.map((e) => e.day) : [])
  const dayEvents = isCurrentMonth ? events.filter((e) => e.day === selected) : []
  const monthLabel = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const shift = (n: number) => setView(new Date(year, month + n, 1))

  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm p-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-heading">Smart Calendar & Events</h3>
        <button className="text-[10px] font-semibold text-primary hover:text-primary-hover transition-premium">View Full Calendar →</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Mini calendar */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <button onClick={() => shift(-1)} className="p-0.5 rounded-lg hover:bg-border/50 transition-premium" aria-label="Previous month"><ChevronLeft className="w-3 h-3 text-body" /></button>
            <span className="text-[10px] font-semibold text-heading">{monthLabel}</span>
            <button onClick={() => shift(1)} className="p-0.5 rounded-lg hover:bg-border/50 transition-premium" aria-label="Next month"><ChevronRight className="w-3 h-3 text-body" /></button>
          </div>
          <div className="grid grid-cols-7 gap-0.5 text-center mb-1">
            {WD.map((d, i) => <span key={i} className="text-[9px] font-semibold text-muted">{d}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {Array.from({ length: firstDay }).map((_, i) => <span key={`b${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const isToday = isCurrentMonth && day === cur
              const isSel = isCurrentMonth && day === selected
              return (
                <button
                  key={day}
                  onClick={() => setSelected(day)}
                  className={`relative h-6 rounded-lg text-[10px] font-medium transition-premium ${
                    isToday ? 'bg-primary text-white font-bold' : isSel ? 'bg-primary/10 text-primary' : 'text-body hover:bg-border/50'
                  }`}
                >
                  {day}
                  {eventDays.has(day) && !isToday && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-0.5 rounded-full bg-primary" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Upcoming events */}
        <div>
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            {isCurrentMonth ? (selected === cur ? "Today's Events" : `Events · ${monthLabel.split(' ')[0]} ${selected}`) : 'Upcoming Events'}
          </p>
          <div className="space-y-1 max-h-[200px] overflow-y-auto no-scrollbar">
            {(dayEvents.length ? dayEvents : events).slice(0, 6).map((e, i) => {
              const m = meta[e.type]
              return (
                <div key={i} className="animate-slide-up flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-border/30 transition-premium">
                  <span className={`w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 ${m.color}`}><m.icon className="w-3 h-3" /></span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-heading truncate">{e.title}</p>
                    <p className="text-[10px] text-muted">{m.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
