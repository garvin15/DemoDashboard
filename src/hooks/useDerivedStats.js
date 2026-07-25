import { useMemo } from 'react'
import { STATUSES, CATEGORIES } from '../types'
import { statusChartColor, categoryChartColor } from '../lib/statusMeta'

// Unique money total for "good" orders (exclude Cancelled + Returned)
function totalRevenue(orders) {
  return orders.reduce((sum, o) => {
    if (o.status === 'Cancelled' || o.status === 'Returned') return sum
    return sum + (o.orderTotal ?? 0)
  }, 0)
}

export function useDerivedStats(orders) {
  const kpis = useMemo(() => {
    const revenue = totalRevenue(orders)
    const total   = orders.length
    const inProcess = orders.filter(o => o.status === 'Pending' || o.status === 'On Process').length
    const delivered = orders.filter(o => o.status === 'Delivered').length
    const avgValue  = total ? revenue / total : 0
    const customers = new Set(orders.map(o => o.customer)).size
    const lowStock  = orders.filter(o => o.stock < 10).length

    return { revenue, total, inProcess, delivered, avgValue, customers, lowStock }
  }, [orders])

  // Revenue trend: last 14 days
  const revenueTrend = useMemo(() => {
    const days = 14
    const labels = []
    const data   = []

    for (let i = days - 1; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))
      const dayTotal = orders
        .filter(o => o.orderDate === key && o.status !== 'Cancelled' && o.status !== 'Returned')
        .reduce((sum, o) => sum + o.orderTotal, 0)
      data.push(parseFloat(dayTotal.toFixed(2)))
    }

    return {
      labels,
      datasets: [{
        label: 'Revenue',
        data,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59,130,246,0.10)',
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#3B82F6',
        fill: true,
      }],
    }
  }, [orders])

  // Orders by status (doughnut)
  const ordersByStatus = useMemo(() => {
    const counts = STATUSES.map(s => orders.filter(o => o.status === s).length)
    return {
      labels: STATUSES,
      datasets: [{
        data: counts,
        backgroundColor: STATUSES.map(s => statusChartColor(s)),
        borderWidth: 0,
      }],
    }
  }, [orders])

  // Orders by category (bar)
  const ordersByCategory = useMemo(() => {
    const counts = CATEGORIES.map(c => orders.filter(o => o.category === c).length)
    return {
      labels: CATEGORIES,
      datasets: [{
        label: 'Orders',
        data: counts,
        backgroundColor: CATEGORIES.map(c => categoryChartColor(c)),
        borderRadius: 6,
      }],
    }
  }, [orders])

  // Top 5 products by revenue (horizontal bar)
  const topProducts = useMemo(() => {
    const map = {}
    orders.forEach(o => {
      if (o.status === 'Cancelled' || o.status === 'Returned') return
      map[o.productName] = (map[o.productName] ?? 0) + o.orderTotal
    })
    const sorted = Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
    return {
      labels: sorted.map(([name]) => name),
      datasets: [{
        label: 'Revenue',
        data: sorted.map(([, val]) => parseFloat(val.toFixed(2))),
        backgroundColor: '#3B82F6',
        borderRadius: 6,
      }],
    }
  }, [orders])

  return { kpis, revenueTrend, ordersByStatus, ordersByCategory, topProducts }
}
