// Centralised mock data + helpers for the Team Dashboard.

export type EmploymentType = 'all' | 'permanent' | 'contract' | 'trainee' | 'intern'

export interface TypeStat {
  present: number
  total: number
}

export interface Site {
  id: string
  name: string
  permanent: TypeStat
  contract: TypeStat
  trainee: TypeStat
  intern: TypeStat
  late: number
  onLeave: number
}

export type SiteStatus = 'Excellent' | 'Good' | 'Watch' | 'Critical'

export const sites: Site[] = [
  { id: 'foxconn', name: 'Foxconn', permanent: { present: 28, total: 30 }, contract: { present: 8, total: 10 }, trainee: { present: 3, total: 4 }, intern: { present: 2, total: 3 }, late: 2, onLeave: 3 },
  { id: 'tata', name: 'Tata Electronics', permanent: { present: 24, total: 26 }, contract: { present: 7, total: 9 }, trainee: { present: 2, total: 3 }, intern: { present: 1, total: 2 }, late: 1, onLeave: 3 },
  { id: 'samsung', name: 'Samsung', permanent: { present: 20, total: 22 }, contract: { present: 5, total: 7 }, trainee: { present: 2, total: 3 }, intern: { present: 2, total: 2 }, late: 2, onLeave: 2 },
  { id: 'wistron', name: 'Wistron', permanent: { present: 17, total: 18 }, contract: { present: 5, total: 6 }, trainee: { present: 2, total: 3 }, intern: { present: 1, total: 1 }, late: 1, onLeave: 2 },
  { id: 'pegatron', name: 'Pegatron', permanent: { present: 13, total: 14 }, contract: { present: 4, total: 5 }, trainee: { present: 2, total: 2 }, intern: { present: 1, total: 1 }, late: 0, onLeave: 1 },
  { id: 'bosch', name: 'Bosch', permanent: { present: 11, total: 12 }, contract: { present: 3, total: 4 }, trainee: { present: 1, total: 2 }, intern: { present: 0, total: 1 }, late: 1, onLeave: 2 },
  { id: 'flextronics', name: 'Flextronics', permanent: { present: 9, total: 10 }, contract: { present: 3, total: 4 }, trainee: { present: 1, total: 1 }, intern: { present: 1, total: 1 }, late: 1, onLeave: 1 },
  { id: 'dixon', name: 'Dixon', permanent: { present: 7, total: 8 }, contract: { present: 2, total: 3 }, trainee: { present: 1, total: 1 }, intern: { present: 0, total: 1 }, late: 2, onLeave: 1 },
  { id: 'sanmina', name: 'Sanmina', permanent: { present: 4, total: 5 }, contract: { present: 2, total: 2 }, trainee: { present: 0, total: 1 }, intern: { present: 0, total: 0 }, late: 1, onLeave: 2 },
  { id: 'jabil', name: 'Jabil', permanent: { present: 2, total: 3 }, contract: { present: 1, total: 2 }, trainee: { present: 1, total: 1 }, intern: { present: 0, total: 0 }, late: 1, onLeave: 1 },
]

const TYPES: Exclude<EmploymentType, 'all'>[] = ['permanent', 'contract', 'trainee', 'intern']

export function sitePresent(site: Site, type: EmploymentType = 'all'): number {
  if (type === 'all') return TYPES.reduce((s, t) => s + site[t].present, 0)
  return site[type].present
}

export function siteTotal(site: Site, type: EmploymentType = 'all'): number {
  if (type === 'all') return TYPES.reduce((s, t) => s + site[t].total, 0)
  return site[type].total
}

export function attendancePct(site: Site, type: EmploymentType = 'all'): number {
  const total = siteTotal(site, type)
  return total === 0 ? 0 : Math.round((sitePresent(site, type) / total) * 100)
}

export function statusFromPct(pct: number): SiteStatus {
  if (pct >= 90) return 'Excellent'
  if (pct >= 80) return 'Good'
  if (pct >= 70) return 'Watch'
  return 'Critical'
}

export const statusStyles: Record<SiteStatus, { dot: string; badge: string }> = {
  Excellent: { dot: 'bg-success', badge: 'bg-success/10 text-success' },
  Good: { dot: 'bg-info', badge: 'bg-info/10 text-info' },
  Watch: { dot: 'bg-warning', badge: 'bg-warning/10 text-warning' },
  Critical: { dot: 'bg-danger', badge: 'bg-danger/10 text-danger' },
}

// Aggregate totals across every site, optionally scoped to an employment type.
export function aggregate(type: EmploymentType = 'all') {
  return sites.reduce(
    (acc, s) => {
      acc.present += sitePresent(s, type)
      acc.total += siteTotal(s, type)
      acc.late += s.late
      acc.onLeave += s.onLeave
      return acc
    },
    { present: 0, total: 0, late: 0, onLeave: 0 }
  )
}

export const typeBreakdown = TYPES.map((t) => ({
  key: t,
  label: t.charAt(0).toUpperCase() + t.slice(1),
  present: sites.reduce((s, x) => s + x[t].present, 0),
  total: sites.reduce((s, x) => s + x[t].total, 0),
}))

export const totalEmployees = aggregate('all').total
export const presentToday = aggregate('all').present
export const onLeaveTotal = aggregate('all').onLeave
export const lateTotal = aggregate('all').late
export const pendingLeave = 7
export const missingCheckins = totalEmployees - presentToday - onLeaveTotal
export const expiringDocs = 5
export const needsAttention = pendingLeave + expiringDocs + missingCheckins
export const criticalAlerts = sites.filter((s) => statusFromPct(attendancePct(s)) === 'Critical').length + 2

export type MetricKey =
  | 'attendance' | 'leave' | 'late' | 'joining' | 'overtime' | 'absentee'

export const analyticsMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const analyticsData: Record<MetricKey, { label: string; unit: string; color: string; values: number[] }> = {
  attendance: { label: 'Attendance Trend', unit: '%', color: '#2563EB', values: [88, 90, 87, 91, 93, 89, 92, 94, 90, 91, 95, 93] },
  leave: { label: 'Leave Trend', unit: '', color: '#8B5CF6', values: [18, 22, 15, 20, 28, 24, 19, 21, 17, 23, 26, 20] },
  late: { label: 'Late Check-in Trend', unit: '', color: '#F59E0B', values: [12, 9, 14, 11, 8, 13, 10, 7, 12, 9, 6, 8] },
  joining: { label: 'Employee Joining Trend', unit: '', color: '#22C55E', values: [6, 4, 8, 5, 9, 7, 11, 8, 6, 10, 12, 9] },
  overtime: { label: 'Overtime Trend', unit: 'h', color: '#3B82F6', values: [120, 140, 110, 160, 175, 150, 165, 180, 145, 170, 190, 160] },
  absentee: { label: 'Absentee Trend', unit: '', color: '#EF4444', values: [35, 30, 38, 32, 28, 34, 29, 25, 33, 30, 22, 27] },
}
