import Modal from './Modal'

export default function ConfirmDialog({ open, onClose, onConfirm, title, message }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title ?? 'Confirm'}
      size="sm"
      footer={
        <>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
          <button
            onClick={() => { onConfirm(); onClose() }}
            className="btn-danger"
          >
            Delete
          </button>
        </>
      }
    >
      <p className="text-sm text-gray-600 dark:text-slate-400">{message}</p>
    </Modal>
  )
}
