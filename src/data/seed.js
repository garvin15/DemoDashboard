import { PRODUCTS, CUSTOMERS } from './catalog.js'
import { STATUSES, PAYMENT, PRIORITY, COURIERS } from '../types.js'

let _counter = 0

function uid() {
  return `ord-${Date.now()}-${++_counter}-${Math.random().toString(36).slice(2, 7)}`
}

function skuFor(product, index) {
  return `${product.skuPrefix}-${1000 + index}`
}

// Weighted random pick: weights array must sum to 1
function weightedPick(items, weights) {
  const r = Math.random()
  let cumulative = 0
  for (let i = 0; i < items.length; i++) {
    cumulative += weights[i]
    if (r <= cumulative) return items[i]
  }
  return items[items.length - 1]
}

// Random date in the last `maxDaysAgo` days, weighted toward recent
function randomDate(maxDaysAgo = 90) {
  // More weight toward recent days: use power to skew toward recent
  const daysAgo = Math.floor(Math.pow(Math.random(), 1.5) * maxDaysAgo)
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toISOString().slice(0, 10)
}

function derivePaymentStatus(status) {
  if (status === 'Delivered' || status === 'Shipped') return 'Paid'
  if (status === 'Cancelled' || status === 'Returned') {
    return Math.random() < 0.6 ? 'Refunded' : 'Pending'
  }
  return Math.random() < 0.5 ? 'Paid' : 'Pending'
}

function randomTracking(courier) {
  const prefix = courier.slice(0, 3).toUpperCase()
  const digits = Math.floor(Math.random() * 9000000000 + 1000000000)
  return `${prefix}${digits}`
}

export function generateSeed() {
  const orders = []
  const COUNT = 62

  // Status distribution: Pending 15%, On Process 20%, Shipped 20%, Delivered 30%, Cancelled 8%, Returned 7%
  const statusWeights = [0.15, 0.20, 0.20, 0.30, 0.08, 0.07]

  for (let i = 0; i < COUNT; i++) {
    const product = PRODUCTS[i % PRODUCTS.length]
    const quantity = Math.floor(Math.random() * 4) + 1
    const price = product.price
    const orderTotal = parseFloat((price * quantity).toFixed(2))
    const status = weightedPick(STATUSES, statusWeights)
    const courier = COURIERS[Math.floor(Math.random() * COURIERS.length)]

    orders.push({
      id: uid(),
      sku: skuFor(product, i),
      productName: product.name,
      category: product.category,
      status,
      price,
      quantity,
      stock: Math.floor(Math.random() * 121),  // 0–120
      orderTotal,
      customer: CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)],
      orderDate: randomDate(90),
      paymentStatus: derivePaymentStatus(status),
      courier,
      tracking: randomTracking(courier),
      priority: Math.random() < 0.2 ? 'Express' : 'Normal',
    })
  }

  return orders
}
