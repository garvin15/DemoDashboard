import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// size: 'sm' | 'md' | 'lg'
const SIZE_CLASS = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
}

export default function Modal({ open, onClose, title, size = 'md', children, footer }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`modal-panel ${SIZE_CLASS[size] ?? SIZE_CLASS.md}`} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2 className="text-base font-bold text-gray-900 dark:text-slate-100">{title}</h2>
          <button onClick={onClose} className="btn-ghost p-1.5" aria-label="Close" autoFocus>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
