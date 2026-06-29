const employees = [
  { name: 'David Kim', role: 'Software Engineer', avatar: 'DK' },
  { name: 'Elena Vance', role: 'Product Manager', avatar: 'EV' },
  { name: 'Ben Wright', role: 'UX Designer', avatar: 'BW' },
]

export function ClockInOutFeed() {
  return (
    <div className="bg-surface rounded-xl border border-border p-3 shadow-sm h-full">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-heading mb-3">Team Status</h3>
      
      <div className="space-y-2">
        {employees.map((employee) => (
          <div key={employee.name} className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white font-bold text-[10px] flex-shrink-0">
                {employee.avatar}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-heading truncate">{employee.name}</p>
                <p className="text-[10px] text-muted truncate">{employee.role}</p>
              </div>
            </div>
            <span className="px-1.5 py-0.5 rounded text-[11px] font-semibold bg-success/15 text-success whitespace-nowrap">
              Online
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
