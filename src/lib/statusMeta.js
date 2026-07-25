/**
 * Single source of truth for status and category presentation.
 * badge: Tailwind badge variant class (applied as "badge badge-{variant}")
 * chart: hex color for Chart.js datasets
 */
export const STATUS_META = {
  'Pending':    { badge: 'badge-warning', chart: '#F59E0B', label: 'Pending'    },
  'On Process': { badge: 'badge-info',    chart: '#0EA5E9', label: 'On Process' },
  'Shipped':    { badge: 'badge-brand',   chart: '#3B82F6', label: 'Shipped'    },
  'Delivered':  { badge: 'badge-success', chart: '#10B981', label: 'Delivered'  },
  'Cancelled':  { badge: 'badge-danger',  chart: '#EF4444', label: 'Cancelled'  },
  'Returned':   { badge: 'badge-muted',   chart: '#9CA3AF', label: 'Returned'   },
}

export const CATEGORY_COLORS = {
  'Phones':      '#3B82F6',
  'Laptops':     '#6366F1',
  'Audio':       '#10B981',
  'Wearables':   '#F59E0B',
  'Accessories': '#8B5CF6',
  'Gaming':      '#EF4444',
}

/** Get badge class string for a status */
export function statusBadgeClass(status) {
  return STATUS_META[status]?.badge ?? 'badge-muted'
}

/** Get chart color for a status */
export function statusChartColor(status) {
  return STATUS_META[status]?.chart ?? '#9CA3AF'
}

/** Get chart color for a category */
export function categoryChartColor(category) {
  return CATEGORY_COLORS[category] ?? '#9CA3AF'
}
