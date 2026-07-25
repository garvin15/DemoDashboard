/**
 * Format a USD number as "$1,299.00"
 */
export function money(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return '$0.00'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

/**
 * Format an ISO date string as "Jan 15, 2025"
 */
export function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

/**
 * Relative time: "Today", "Yesterday", "2d ago", "3mo ago"
 */
export function relativeTime(iso) {
  if (!iso) return '—'
  const diff = Date.now() - new Date(iso + 'T00:00:00').getTime()
  const days = Math.floor(diff / 86_400_000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}
