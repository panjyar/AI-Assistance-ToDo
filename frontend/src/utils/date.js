/**
 * Functionality: Utility functions for formatting and manipulating dates.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
export function formatDate(dateValue) {
  if (!dateValue) return 'No due date'

  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return 'Invalid date'

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function toInputDate(dateValue) {
  if (!dateValue) return ''
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return ''
  return date.toISOString().slice(0, 10)
}
