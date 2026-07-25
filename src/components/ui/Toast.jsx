import { useState, useEffect, useCallback } from 'react'

// Simple event bus
const listeners = new Set()
let _id = 0

export const toast = {
  success: (msg) => emit('success', msg),
  error:   (msg) => emit('error', msg),
  info:    (msg) => emit('info', msg),
}

function emit(type, message) {
  const id = ++_id
  listeners.forEach(fn => fn({ id, type, message }))
}

const TYPE_STYLE = {
  success: 'border-green-500 text-green-700 dark:text-green-400',
  error:   'border-red-500   text-red-700   dark:text-red-400',
  info:    'border-blue-500  text-blue-700  dark:text-blue-400',
}

function ToastItem({ item, onRemove }) {
  useEffect(() => {
    const t = setTimeout(() => onRemove(item.id), 3200)
    return () => clearTimeout(t)
  }, [item.id, onRemove])

  return (
    <div className={`flex items-start gap-3 bg-white dark:bg-slate-800 border-l-4 ${TYPE_STYLE[item.type]} shadow-lg rounded-r-xl px-4 py-3 text-sm max-w-xs w-full pointer-events-auto`}>
      <span className="flex-1">{item.message}</span>
      <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-gray-600 mt-0.5 flex-shrink-0">✕</button>
    </div>
  )
}

export function ToastContainer() {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  useEffect(() => {
    const handler = (item) => setToasts(prev => [...prev, item])
    listeners.add(handler)
    return () => listeners.delete(handler)
  }, [])

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(item => (
        <ToastItem key={item.id} item={item} onRemove={remove} />
      ))}
    </div>
  )
}
