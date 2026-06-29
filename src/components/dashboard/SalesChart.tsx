export function SalesChart() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const incomeData = [45, 52, 38, 65, 72, 68]
  const expenseData = [30, 35, 28, 42, 38, 45]
  const maxValue = Math.max(...incomeData, ...expenseData)
  
  return (
    <div className="bg-surface rounded-xl border border-border p-3 shadow-sm h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-heading">Sales Overview</h3>
        <div className="flex items-center gap-2.5 text-[11px]">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span className="text-muted">Income</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-danger" />
            <span className="text-muted">Expenses</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-end justify-between h-[120px] gap-2">
        {months.map((month, index) => {
          const incomeHeight = (incomeData[index] / maxValue) * 100
          const expenseHeight = (expenseData[index] / maxValue) * 100
          
          return (
            <div key={month} className="flex-1 flex flex-col items-center gap-1.5 group">
              <div className="flex items-end gap-0.5 w-full h-full">
                <div
                  className="flex-1 bg-success rounded-t transition-all duration-300 group-hover:opacity-80 relative"
                  style={{ height: `${incomeHeight}%` }}
                  title={`Income: $${incomeData[index]}K`}
                />
                <div
                  className="flex-1 bg-danger rounded-t transition-all duration-300 group-hover:opacity-80 relative"
                  style={{ height: `${expenseHeight}%` }}
                  title={`Expense: $${expenseData[index]}K`}
                />
              </div>
              <span className="text-[10px] text-muted">{month}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
