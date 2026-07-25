import { statusBadgeClass } from '../../lib/statusMeta'

/** General-purpose badge. variant='warning'|'info'|'brand'|'success'|'danger'|'muted'  */
export function Badge({ children, variant = 'muted' }) {
  return (
    <span className={`badge badge-${variant}`}>{children}</span>
  )
}

/** Convenience badge that auto-maps a status string to the right variant */
export function StatusBadge({ status }) {
  const cls = statusBadgeClass(status)
  // cls is like "badge-warning" — extract the variant
  const variant = cls.replace('badge-', '')
  return <Badge variant={variant}>{status}</Badge>
}
