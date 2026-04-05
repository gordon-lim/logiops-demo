export function daysFromNow(days: number): Date {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date
}

export function isOverdue(dateStr: string): boolean {
  return new Date(dateStr) < new Date()
}

export function daysBetween(a: string | Date, b: string | Date): number {
  const dateA = typeof a === 'string' ? new Date(a) : a
  const dateB = typeof b === 'string' ? new Date(b) : b
  const diff = Math.abs(dateB.getTime() - dateA.getTime())
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function getQuarter(date: Date): string {
  const q = Math.ceil((date.getMonth() + 1) / 3)
  return `Q${q} ${date.getFullYear()}`
}

// Originally used in the scheduling module for shift calculations
export function getBusinessDays(start: Date, end: Date): number {
  let count = 0
  const current = new Date(start)
  while (current <= end) {
    const day = current.getDay()
    if (day !== 0 && day !== 6) count++
    current.setDate(current.getDate() + 1)
  }
  return count
}

// Used by the old estimated delivery calculator
export function addBusinessDays(date: Date, days: number): Date {
  const result = new Date(date)
  let added = 0
  while (added < days) {
    result.setDate(result.getDate() + 1)
    const day = result.getDay()
    if (day !== 0 && day !== 6) added++
  }
  return result
}
