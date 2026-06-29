import { useState, useEffect } from 'react'

interface DepartmentMetric {
  name: string
  efficiency: number
  avatars: string[]
  color: string
}

export function DepartmentalPerformanceHub() {
  const departments: DepartmentMetric[] = [
    { name: 'Engineering Operations', efficiency: 92, avatars: ['AK', 'PS', 'RV'], color: 'bg-primary' },
    { name: 'Talent Acquisition', efficiency: 78, avatars: ['SJ', 'MC'], color: 'bg-success' },
    { name: 'Customer Relations', efficiency: 85, avatars: ['DK', 'EV', 'BW'], color: 'bg-warning' },
    { name: 'Finance Admin', efficiency: 64, avatars: ['JC', 'TL'], color: 'bg-purple' }
  ]

  // Animated progress bars on initial render
  const [animatedWidths, setAnimatedWidths] = useState<number[]>(departments.map(() => 0))

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedWidths(departments.map(d => d.efficiency))
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="bg-surface rounded-xl border border-border p-3.5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">
            Departmental Performance Hub
          </h3>
        </div>
        
        <div className="space-y-2.5">
          {departments.map((dept, index) => (
            <div key={dept.name} className="space-y-1">
              {/* Row 1: Department Label & Avatar Group */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-heading">{dept.name}</span>
                <div className="flex items-center -space-x-1.5 overflow-hidden">
                  {dept.avatars.map((avatar, idx) => (
                    <div
                      key={idx}
                      className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-primary-secondary flex items-center justify-center text-white text-[9px] font-bold border border-surface flex-shrink-0"
                      title={avatar}
                    >
                      {avatar}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Row 2: Percentage Value */}
              <div className="flex items-center">
                <span className="text-[11px] font-semibold text-heading">{animatedWidths[index]}%</span>
              </div>
              
              {/* Row 3: Minimalist Horizontal Progress Bar */}
              <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                <div
                  className={`h-full ${dept.color} rounded-full transition-all duration-700 ease-out`}
                  style={{ width: `${animatedWidths[index]}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
