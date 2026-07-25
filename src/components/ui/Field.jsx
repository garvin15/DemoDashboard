export default function Field({ label, error, children }) {
  return (
    <div className="mb-4">
      {label && <label className="field-label">{label}</label>}
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  )
}
