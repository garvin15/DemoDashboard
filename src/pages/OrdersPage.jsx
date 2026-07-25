import { useState } from 'react'
import { useOrders } from '../store/OrdersContext'
import { useDerivedStats } from '../hooks/useDerivedStats'
import { useTableControls } from '../hooks/useTableControls'
import { toast } from '../components/ui/Toast'
import PageHeader from '../components/layout/PageHeader'
import OrderFilters from '../components/orders/OrderFilters'
import OrderTable from '../components/orders/OrderTable'
import OrderFormModal from '../components/orders/OrderFormModal'
import OrderDetailModal from '../components/orders/OrderDetailModal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import Pagination from '../components/ui/Pagination'
import ExportButtons from '../components/orders/ExportButtons'

export default function OrdersPage() {
  const { orders, addOrder, updateOrder, deleteOrder, resetDemo } = useOrders()
  const { kpis: { lowStock: lowStockCount } } = useDerivedStats(orders)
  const {
    search, category, status, sortKey, sortDir, page, perPage,
    setSearch, setCategory, setStatus, setPage, setPerPage, toggleSort,
    visibleRows, filtered, pageInfo,
  } = useTableControls(orders)

  const [viewOrder,    setViewOrder]    = useState(null)
  const [editOrder,    setEditOrder]    = useState(null)  // null = closed, {} = new, {...} = edit
  const [deleteTarget, setDeleteTarget] = useState(null)

  function handleSave(data) {
    if (data.id) {
      updateOrder(data)
      toast.success(`Order ${data.sku} updated`)
    } else {
      addOrder(data)
      toast.success('New order created')
    }
  }

  function handleDelete() {
    if (!deleteTarget) return
    deleteOrder(deleteTarget.id)
    toast.success(`Order ${deleteTarget.sku} deleted`)
    setDeleteTarget(null)
  }

  const filterParts = []
  if (search)   filterParts.push(`Search: "${search}"`)
  if (category) filterParts.push(`Category: ${category}`)
  if (status)   filterParts.push(`Status: ${status}`)
  const filterSummary = filterParts.join(', ') || 'All orders'

  return (
    <div>
      <PageHeader title="Orders" subtitle={`${orders.length} total orders`}>
        <ExportButtons rows={filtered} filterSummary={filterSummary} />
        <button onClick={() => { resetDemo(); toast.info('Demo data reset') }} className="btn-secondary text-xs">
          ↺ Reset Demo
        </button>
        <button onClick={() => setEditOrder({})} className="btn-primary">+ New Order</button>
      </PageHeader>

      {lowStockCount > 0 && (
        <div role="alert" className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl flex items-center gap-2 text-sm text-yellow-700 dark:text-yellow-400">
          <span>⚠️</span>
          <span><strong>{lowStockCount}</strong> product{lowStockCount > 1 ? 's' : ''} with low stock (under 10 units)</span>
        </div>
      )}

      <OrderFilters
        search={search} category={category} status={status} perPage={perPage}
        onSearch={setSearch} onCategory={setCategory} onStatus={setStatus} onPerPage={setPerPage}
      />

      <OrderTable
        rows={visibleRows}
        sortKey={sortKey} sortDir={sortDir} onSort={toggleSort}
        onView={setViewOrder}
        onEdit={setEditOrder}
        onDelete={setDeleteTarget}
      />

      <div className="mt-2">
        <Pagination pageInfo={pageInfo} onPageChange={setPage} />
      </div>

      {/* Modals */}
      <OrderDetailModal order={viewOrder} onClose={() => setViewOrder(null)} />

      {editOrder !== null && (
        <OrderFormModal
          order={Object.keys(editOrder).length ? editOrder : undefined}
          onClose={() => setEditOrder(null)}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Order"
        message={deleteTarget ? `Delete order ${deleteTarget.sku} for ${deleteTarget.customer}? This cannot be undone.` : ''}
      />
    </div>
  )
}
