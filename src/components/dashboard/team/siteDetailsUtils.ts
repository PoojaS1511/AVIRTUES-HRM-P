import { EmploymentType, Site, sitePresent, siteTotal, attendancePct, statusFromPct } from './teamData'

export type ColKey =
  | 'name' | 'att' | 'total' | 'present' | 'absent'
  | 'perm' | 'contract' | 'trainee' | 'intern' | 'late' | 'leave'

export const cols: { key: ColKey; label: string }[] = [
  { key: 'name', label: 'Site' },
  { key: 'att', label: 'Att %' },
  { key: 'total', label: 'Total' },
  { key: 'present', label: 'Present' },
  { key: 'absent', label: 'Absent' },
  { key: 'perm', label: 'Perm Present' },
  { key: 'contract', label: 'Contract Present' },
  { key: 'trainee', label: 'Trainee Present' },
  { key: 'intern', label: 'Intern Present' },
  { key: 'late', label: 'Late' },
  { key: 'leave', label: 'On Leave' },
]

export function cellValue(site: Site, key: ColKey, type: EmploymentType): number {
  switch (key) {
    case 'att': return attendancePct(site, type)
    case 'total': return siteTotal(site, type)
    case 'present': return sitePresent(site, type)
    case 'absent': return siteTotal(site, type) - sitePresent(site, type)
    case 'perm': return site.permanent.present
    case 'contract': return site.contract.present
    case 'trainee': return site.trainee.present
    case 'intern': return site.intern.present
    case 'late': return site.late
    case 'leave': return site.onLeave
    default: return 0
  }
}

export function exportSites(rows: Site[], type: EmploymentType, format: 'csv' | 'excel') {
  const header = [...cols.map((c) => c.label), 'Status']
  const lines = rows.map((s) => {
    const cells = cols.map((c) => (c.key === 'name' ? s.name : String(cellValue(s, c.key, type))))
    cells.push(statusFromPct(attendancePct(s, type)))
    return cells.join(',')
  })
  const content = [header.join(','), ...lines].join('\n')
  const ext = format === 'excel' ? 'xls' : 'csv'
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `site-workforce-details.${ext}`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
