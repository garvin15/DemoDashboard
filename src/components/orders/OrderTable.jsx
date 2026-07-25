import { StatusBadge } from '../ui/Badge'
import { money, formatDate } from '../../lib/format'

const COLUMNS = [
  { key: 'sku',           label: 'SKU',         sortable: true  },
  { key: 'productName',   label: 'Product',      sortable: true  },
  { key: 'category',      label: 'Category',     sortable: true  },
  { key: 'status',        label: 'Status',       sortable: true  },
  { key: 'price',         label: 'Price',        sortable: true  },
  { key: 'quantity',      label: 'Qty',          sortable: true  },
  { key: 'stock',         label: 'Stock',        sortable: true  },
  { key: 'orderTotal',    label: 'Total',        sortable: true  },
  { key: 'customer',      label: 'Customer',     sortable: true  },
  { key: 'orderDate',     label: 'Order Date',   sortable: true  },
  { key: 'paymentStatus', label: 'Payment',      sortable: true  },
  { key: 'priority',      label: 'Priority',     sortable: false },
  { key: 'actions',       label: '',             sortable: false },
]

const PAYMENT_VARIANT = {
  Paid:     'success',
  Pending:  'warning',
  Refunded: 'info',
}

const PRIORITY_VARIANT = {
  Express: 'danger',
  Normal:  'muted',
}

export default function OrderTable({ rows, sortKey, sortDir, onSort, onView, onEdit, onDelete }) {
  return (
    <div className="card card-accent">
      <div className="table-wrap">
        <table className="data" role="table" aria-label="Orders table">
          <thead>
            <tr>
              {COLUMNS.map(col => (
                <th key={col.key} scope="col" className={col.sortable ? 'cursor-pointer select-none' : ''}>
                  {col.sortable ? (
                    <button
                      onClick={() => onSort(col.key)}
                      className="flex items-center gap-1 group"
                    >
                      {col.label}
                      <span className="text-gray-300 dark:text-slate-600 group-hover:text-gray-500">
                        {sortKey === col.key
                          ? sortDir === 'asc' ? ' ↑' : ' ↓'
                          : ' ↕'}
                      </span>
                    </button>
                  ) : col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="text-center py-12 text-gray-400 dark:text-slate-500">
                  <div className="text-3xl mb-2">📭</div>
                  <div className="text-sm font-medium">No orders found</div>
                  <div className="text-xs mt-1">Try adjusting your search or filters</div>
                </td>
              </tr>
            ) : rows.map(row => (
              <tr key={row.id}>
                <td className="font-mono text-xs text-gray-500 dark:text-slate-400">{row.sku}</td>
                <td className="font-medium text-gray-900 dark:text-slate-100 max-w-[180px] truncate">{row.productName}</td>
                <td><span className="badge badge-muted">{row.category}</span></td>
                <td><StatusBadge status={row.status} /></td>
                <td className="text-right font-mono">{money(row.price)}</td>
                <td className="text-center">{row.quantity}</td>
                <td className={`text-center font-medium ${row.stock < 10 ? 'text-red-500' : ''}`}>
                  {row.stock}
                  {row.stock < 10 && <span className="ml-1 text-[9px] text-red-500">LOW</span>}
                </td>
                <td className="text-right font-semibold">{money(row.orderTotal)}</td>
                <td className="max-w-[140px] truncate">{row.customer}</td>
                <td className="text-gray-500 dark:text-slate-400 text-xs">{formatDate(row.orderDate)}</td>
                <td>
                  <span className={`badge badge-${PAYMENT_VARIANT[row.paymentStatus] ?? 'muted'}`}>
                    {row.paymentStatus}
                  </span>
                </td>
                <td>
                  <span className={`badge badge-${PRIORITY_VARIANT[row.priority] ?? 'muted'}`}>
                    {row.priority}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-1 justify-end">
                    <button onClick={() => onView?.(row)} className="btn-ghost px-1.5 py-1 text-xs" title="View" aria-label={`View order ${row.sku}`}>👁</button>
                    <button onClick={() => onEdit?.(row)} className="btn-ghost px-1.5 py-1 text-xs" title="Edit" aria-label={`Edit order ${row.sku}`}>✏️</button>
                    <button onClick={() => onDelete?.(row)} className="btn-ghost px-1.5 py-1 text-xs text-red-500 hover:bg-red-50" title="Delete" aria-label={`Delete order ${row.sku}`}>🗑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
