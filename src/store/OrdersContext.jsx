import { createContext, useContext, useReducer, useEffect } from 'react'
import { generateSeed } from '../data/seed.js'

const STORAGE_KEY = 'electro.orders.v1'

function uid() {
  return `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return { orders: parsed }
      if (parsed && Array.isArray(parsed.orders)) return parsed
    }
  } catch {}
  return { orders: generateSeed() }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return { orders: [action.order, ...state.orders] }
    case 'UPDATE':
      return { orders: state.orders.map(o => o.id === action.order.id ? action.order : o) }
    case 'DELETE':
      return { orders: state.orders.filter(o => o.id !== action.id) }
    case 'RESET':
      return { orders: generateSeed() }
    default:
      return state
  }
}

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  // useReducer with 3-arg init: loadInitial(null) is called once, returns { orders: [...] }
  const [state, dispatch] = useReducer(reducer, null, loadInitial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.orders))
    } catch {}
  }, [state.orders])

  const addOrder = (data) => {
    const order = {
      ...data,
      id: uid(),
      orderTotal: parseFloat((data.price * data.quantity).toFixed(2)),
    }
    dispatch({ type: 'ADD', order })
  }

  const updateOrder = (order) => {
    const updated = {
      ...order,
      orderTotal: parseFloat((order.price * order.quantity).toFixed(2)),
    }
    dispatch({ type: 'UPDATE', order: updated })
  }

  const deleteOrder = (id) => dispatch({ type: 'DELETE', id })
  const resetDemo   = ()  => dispatch({ type: 'RESET' })

  return (
    <OrdersContext.Provider value={{ orders: state.orders, addOrder, updateOrder, deleteOrder, resetDemo }}>
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider')
  return ctx
}
