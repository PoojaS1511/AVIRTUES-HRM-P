import { typeBreakdown } from './teamData'
import { AnimatedBar } from './ui'

const toneByKey: Record<string, string> = {
  permanent: 'bg-primary',
  contract: 'bg-info',
  trainee: 'bg-purple',
  intern: 'bg-warning',
}

export function WorkforceAnalysis() {
  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm p-4 h-full">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-heading">Today's Workforce Analysis</h3>
        <p className="text-[11px] text-muted">Present vs total by employment type</p>
      </div>

      <div className="space-y-3.5">
        {typeBreakdown.map((t, i) => {
          const pct = t.total === 0 ? 0 : Math.round((t.present / t.total) * 100)
          return (
            <div key={t.key}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-heading">{t.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-body tabular-nums">
                    {t.present} / {t.total}
                  </span>
                  <span className="text-[10px] font-bold text-muted tabular-nums w-9 text-right">{pct}%</span>
                </div>
              </div>
              <AnimatedBar pct={pct} colorClass={toneByKey[t.key]} heightClass="h-2" delay={i * 90} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
