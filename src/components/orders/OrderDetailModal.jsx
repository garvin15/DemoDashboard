import Modal from '../ui/Modal'
import { StatusBadge } from '../ui/Badge'
import { money, formatDate } from '../../lib/format'

const Row = ({ label, value }) => (
  <div className="flex justify-between py-2 border-b border-gray-100 dark:border-slate-700 last:border-0">
    <span className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wide">{label}</span>
    <span className="text-sm text-gray-800 dark:text-slate-200 text-right max-w-[55%] truncate">{value}</span>
  </div>
)

export default function OrderDetailModal({ order, onClose }) {
  if (!order) return null
  return (
    <Modal open={!!order} onClose={onClose} title={`Order — ${order.sku}`} size="md">
      <Row label="SKU"          value={<span className="font-mono text-xs">{order.sku}</span>} />
      <Row label="Product"      value={order.productName} />
      <Row label="Category"     value={order.category} />
      <Row label="Status"       value={<StatusBadge status={order.status} />} />
      <Row label="Price"        value={money(order.price)} />
      <Row label="Qty"          value={order.quantity} />
      <Row label="Stock"        value={order.stock} />
      <Row label="Order Total"  value={money(order.orderTotal)} />
      <Row label="Customer"     value={order.customer} />
      <Row label="Order Date"   value={formatDate(order.orderDate)} />
      <Row label="Payment"      value={order.paymentStatus} />
      <Row label="Priority"     value={order.priority} />
      <Row label="Courier"      value={order.courier} />
      <Row label="Tracking"     value={<span className="font-mono text-xs">{order.tracking}</span>} />
    </Modal>
  )
}
