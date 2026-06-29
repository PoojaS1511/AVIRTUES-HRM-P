const approvals = [
  { name: 'Sarah Johnson', leaveType: 'Casual Leave - 2 Days', avatar: 'SJ' },
  { name: 'Michael Chen', leaveType: 'Medical Leave - 1 Day', avatar: 'MC' },
  { name: 'Emily Davis', leaveType: 'Sick Leave - 3 Days', avatar: 'ED' },
]

export function PendingApprovals() {
  return (
    <div className="bg-surface rounded-xl border border-border p-3 shadow-sm h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-heading">Pending Approvals</h3>
        <button className="text-xs text-primary hover:text-primary-hover font-semibold transition-premium">
          View All
        </button>
      </div>
      
      <div className="space-y-2">
        {approvals.map((approval) => (
          <div key={approval.name} className="p-2 bg-background/40 rounded-lg border border-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white font-bold text-[10px] flex-shrink-0">
                {approval.avatar}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-heading truncate">{approval.name}</p>
                <p className="text-[10px] text-muted truncate">{approval.leaveType}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button className="py-1 px-2.5 rounded bg-success text-white text-xs font-semibold hover:bg-success/90 transition-premium shadow-sm">
                Approve
              </button>
              <button className="py-1 px-2.5 rounded bg-danger text-white text-xs font-semibold hover:bg-danger/90 transition-premium shadow-sm">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
