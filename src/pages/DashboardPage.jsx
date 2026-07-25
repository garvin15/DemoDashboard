import { useOrders } from '../store/OrdersContext'
import { useDerivedStats } from '../hooks/useDerivedStats'
import PageHeader from '../components/layout/PageHeader'
import KpiCards from '../components/dashboard/KpiCards'
import RevenueTrend from '../components/charts/RevenueTrend'
import StatusDoughnut from '../components/charts/StatusDoughnut'
import CategoryBar from '../components/charts/CategoryBar'
import TopProductsBar from '../components/charts/TopProductsBar'
import { StatusBadge } from '../components/ui/Badge'
import { money, formatDate } from '../lib/format'

export default function DashboardPage() {
  const { orders } = useOrders()
  const { kpis, revenueTrend, ordersByStatus, ordersByCategory, topProducts } = useDerivedStats(orders)

  // 5 most recent orders (by orderDate desc)
  const recent = [...orders]
    .sort((a, b) => b.orderDate.localeCompare(a.orderDate))
    .slice(0, 5)

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Electronics store overview" />

      <KpiCards kpis={kpis} />

      {kpis.lowStock > 0 && (
        <div role="alert" className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl flex items-center gap-2 text-sm text-yellow-700 dark:text-yellow-400">
          <span>⚠️</span>
          <span><strong>{kpis.lowStock}</strong> product{kpis.lowStock > 1 ? 's' : ''} with low stock — check the Orders page</span>
        </div>
      )}

      {/* Charts row — 2/3 line + 1/3 doughnut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="lg:col-span-2">
          <RevenueTrend data={revenueTrend} />
        </div>
        <StatusDoughnut data={ordersByStatus} />
      </div>

      {/* Second row — category bar + top products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <CategoryBar data={ordersByCategory} />
        <TopProductsBar data={topProducts} />
      </div>

      {/* Recent orders mini-table */}
      <div className="card card-accent">
        <div className="p-4 border-b border-gray-100 dark:border-slate-700">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300">Recent Orders</h3>
        </div>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(o => (
                <tr key={o.id}>
                  <td className="font-mono text-xs text-gray-500">{o.sku}</td>
                  <td className="font-medium text-gray-900 dark:text-slate-100">{o.productName}</td>
                  <td>{o.customer}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td className="text-right font-semibold">{money(o.orderTotal)}</td>
                  <td className="text-gray-500 text-xs">{formatDate(o.orderDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
