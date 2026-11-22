const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function formatCollectionMonth(month: number, year: number): string {
  const label = MONTHS[Math.min(Math.max(month, 1), 12) - 1]
  return `${label} ${year}`
}

export { MONTHS }
