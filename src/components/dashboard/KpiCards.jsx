import { money } from '../../lib/format'

const CARDS = [
  { key: 'revenue',   emoji: '💰', label: 'Total Revenue',    format: money },
  { key: 'total',     emoji: '📦', label: 'Total Orders',     format: v => v },
  { key: 'inProcess', emoji: '⚙️', label: 'In Process',       format: v => v },
  { key: 'delivered', emoji: '✅', label: 'Delivered',         format: v => v },
  { key: 'customers', emoji: '👥', label: 'Unique Customers',  format: v => v },
]

export default function KpiCards({ kpis }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
      {CARDS.map(({ key, emoji, label, format }) => (
        <div key={key} className="kpi">
          <div className="kpi-icon">{emoji}</div>
          <div className="kpi-label">{label}</div>
          <div className="kpi-value">{format(kpis[key])}</div>
        </div>
      ))}
    </div>
  )
}
