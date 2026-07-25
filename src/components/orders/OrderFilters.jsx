import { CATEGORIES, STATUSES } from '../../types'

export default function OrderFilters({ search, category, status, perPage, onSearch, onCategory, onStatus, onPerPage }) {
  return (
    <div className="card p-4 mb-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search */}
        <div>
          <label className="field-label">Search</label>
          <input
            type="text"
            className="field"
            placeholder="Product, SKU, customer, tracking…"
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
        </div>

        {/* Category */}
        <div>
          <label className="field-label">Category</label>
          <select className="field" value={category} onChange={e => onCategory(e.target.value)}>
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="field-label">Status</label>
          <select className="field" value={status} onChange={e => onStatus(e.target.value)}>
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Per page */}
        <div>
          <label className="field-label">Per Page</label>
          <select className="field" value={perPage} onChange={e => onPerPage(Number(e.target.value))}>
            {[10, 25, 50].map(n => <option key={n} value={n}>{n} rows</option>)}
          </select>
        </div>
      </div>
    </div>
  )
}
