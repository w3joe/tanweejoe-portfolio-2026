const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

function parseMonthYear(value: string): Date | null {
  const [mon, year] = value.split(' ')
  const month = MONTHS.indexOf(mon ?? '')
  const parsedYear = Number(year)
  if (month < 0 || !Number.isFinite(parsedYear)) return null
  return new Date(parsedYear, month, 1)
}

function formatMonths(total: number): string {
  const months = Math.max(total, 1)
  const years = Math.floor(months / 12)
  const rem = months % 12
  const parts: string[] = []
  if (years === 1) parts.push('1 yr')
  else if (years > 1) parts.push(`${years} yrs`)
  if (rem === 1) parts.push('1 mo')
  else if (rem > 1) parts.push(`${rem} mos`)
  return parts.join(' ')
}

/** "Mar 26" — matches formatEntryDate so every date on the site agrees. */
function stamp(date: Date): string {
  return Intl.DateTimeFormat('en-GB', {
    month: 'short',
    year: '2-digit',
  }).format(date)
}

/** Shortens an already-written "Mar 2026" to "Mar 26". */
export function shortenMonthYear(value: string): string {
  const parsed = parseMonthYear(value)
  return parsed ? stamp(parsed) : value
}

export type Tenure = {
  /** "Mar 26 — now" */
  range: string
  /** "7 mos" */
  duration: string
}

/**
 * Split so the row can set the range and the duration on separate lines in a
 * fixed right-hand column, ledger-style.
 */
export function formatTenure(start: string, end: string): Tenure {
  const from = parseMonthYear(start)
  const isCurrent = end === 'Present'
  const to = isCurrent ? new Date() : parseMonthYear(end)

  if (!from || !to) return { range: `${start} — ${end}`, duration: '' }

  const months =
    (to.getFullYear() - from.getFullYear()) * 12 +
    (to.getMonth() - from.getMonth())

  return {
    range: `${stamp(from)} — ${isCurrent ? 'now' : stamp(to)}`,
    duration: formatMonths(months),
  }
}
