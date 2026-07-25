import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import Field from '../ui/Field'
import { CATEGORIES, STATUSES, PAYMENT, PRIORITY, COURIERS } from '../../types'

const EMPTY = {
  sku: '', productName: '', category: 'Phones', status: 'Pending',
  price: '', quantity: 1, stock: '', customer: '',
  orderDate: new Date().toISOString().slice(0, 10),
  paymentStatus: 'Pending', courier: 'FedEx', tracking: '', priority: 'Normal',
}

function validate(form) {
  const errors = {}
  if (!form.productName.trim()) errors.productName = 'Product name is required'
  if (!form.sku.trim())         errors.sku = 'SKU is required'
  if (!form.customer.trim())    errors.customer = 'Customer name is required'
  if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
    errors.price = 'Valid price required'
  if (!form.quantity || isNaN(Number(form.quantity)) || Number(form.quantity) < 1)
    errors.quantity = 'Quantity must be at least 1'
  return errors
}

export default function OrderFormModal({ order, onClose, onSave }) {
  const isEdit = !!order
  const [form, setForm] = useState(isEdit ? { ...order, price: String(order.price), quantity: String(order.quantity), stock: String(order.stock) } : { ...EMPTY })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(isEdit ? { ...order, price: String(order.price), quantity: String(order.quantity), stock: String(order.stock) } : { ...EMPTY })
    setErrors({})
  }, [order, isEdit])

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  const orderTotal = (Number(form.price) * Number(form.quantity)) || 0

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    onSave({
      ...(isEdit ? { id: order.id } : {}),
      ...form,
      price: parseFloat(Number(form.price).toFixed(2)),
      quantity: parseInt(form.quantity, 10),
      stock: parseInt(form.stock, 10) || 0,
    })
    onClose()
  }

  return (
    <Modal
      open={true}
      onClose={onClose}
      title={isEdit ? `Edit Order — ${order.sku}` : 'New Order'}
      size="lg"
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          <button type="submit" form="order-form" className="btn-primary">
            {isEdit ? 'Save Changes' : 'Create Order'}
          </button>
        </>
      }
    >
      <form id="order-form" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <Field label="SKU *" error={errors.sku}>
            <input className="field" value={form.sku} onChange={set('sku')} placeholder="PHN-1001" autoFocus />
          </Field>
          <Field label="Product Name *" error={errors.productName}>
            <input className="field" value={form.productName} onChange={set('productName')} placeholder="iPhone 15 Pro" />
          </Field>
          <Field label="Category">
            <select className="field" value={form.category} onChange={set('category')}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select className="field" value={form.status} onChange={set('status')}>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Price (USD) *" error={errors.price}>
            <input type="number" className="field" value={form.price} onChange={set('price')} placeholder="1299.00" min="0" step="0.01" />
          </Field>
          <Field label="Quantity *" error={errors.quantity}>
            <input type="number" className="field" value={form.quantity} onChange={set('quantity')} min="1" />
          </Field>
          <Field label="Stock">
            <input type="number" className="field" value={form.stock} onChange={set('stock')} min="0" />
          </Field>
          <Field label="Customer *" error={errors.customer}>
            <input className="field" value={form.customer} onChange={set('customer')} placeholder="Customer name" />
          </Field>
          <Field label="Order Date">
            <input type="date" className="field" value={form.orderDate} onChange={set('orderDate')} />
          </Field>
          <Field label="Payment Status">
            <select className="field" value={form.paymentStatus} onChange={set('paymentStatus')}>
              {PAYMENT.map(p => <option key={p}>{p}</option>)}
            </select>
          </Field>
          <Field label="Courier">
            <select className="field" value={form.courier} onChange={set('courier')}>
              {COURIERS.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Tracking #">
            <input className="field" value={form.tracking} onChange={set('tracking')} placeholder="FED1234567890" />
          </Field>
          <Field label="Priority">
            <select className="field" value={form.priority} onChange={set('priority')}>
              {PRIORITY.map(p => <option key={p}>{p}</option>)}
            </select>
          </Field>
        </div>
        {/* Live total preview */}
        <div className="mt-2 p-3 bg-gray-50 dark:bg-slate-800 rounded-xl text-sm">
          <span className="text-gray-500 dark:text-slate-400">Order Total Preview: </span>
          <span className="font-bold text-gray-900 dark:text-slate-100">
            ${orderTotal.toFixed(2)}
          </span>
        </div>
      </form>
    </Modal>
  )
}
