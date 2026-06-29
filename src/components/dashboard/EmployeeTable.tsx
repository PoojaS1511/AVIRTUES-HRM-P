const employees = [
  { name: 'Arun Kumar', department: 'Engineering', role: 'Frontend Developer', status: 'Onboarding', statusColor: 'warning', joinDate: 'June 15, 2026', avatar: 'AK' },
  { name: 'Priya Sharma', department: 'HR Team', role: 'Talent Acquisition', status: 'Active', statusColor: 'success', joinDate: 'May 10, 2026', avatar: 'PS' },
  { name: 'Rahul Vance', department: 'Design', role: 'UI/UX Designer', status: 'Probation', statusColor: 'purple', joinDate: 'Apr 01, 2026', avatar: 'RV' },
]

const statusColors = {
  warning: 'bg-warning/10 text-warning',
  success: 'bg-success/10 text-success',
  purple: 'bg-indigo-50 text-indigo-700 border border-indigo-100', // unified color scheme
}

export function EmployeeTable() {
  return (
    <div className="bg-surface rounded-xl border border-border p-3 shadow-sm h-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-heading">Employee Lifecycle & Status</h3>
        <button className="text-xs text-primary hover:text-primary-hover font-semibold transition-premium">
          View All
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap">Employee</th>
              <th className="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap">Department</th>
              <th className="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap">Role</th>
              <th className="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap">Status</th>
              <th className="text-left py-1.5 px-2 text-xs font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap">Join Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {employees.map((employee) => (
              <tr key={employee.name} className="hover:bg-border/30 transition-premium">
                <td className="py-2 px-2 text-xs leading-5">
                  <div className="flex items-center gap-2">
                    <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white font-bold text-[10px]">
                      {employee.avatar}
                    </div>
                    <span className="font-semibold text-heading">{employee.name}</span>
                  </div>
                </td>
                <td className="py-2 px-2 text-xs leading-5 text-body">{employee.department}</td>
                <td className="py-2 px-2 text-xs leading-5 text-body">{employee.role}</td>
                <td className="py-2 px-2 text-xs leading-5">
                  <span className={`inline-block px-1.5 py-0.5 rounded text-[11px] font-semibold ${statusColors[employee.statusColor as keyof typeof statusColors]}`}>
                    {employee.status}
                  </span>
                </td>
                <td className="py-2 px-2 text-xs leading-5 text-muted">{employee.joinDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
