export default function Pagination({ pageInfo, onPageChange }) {
  const { page, totalPages, total, perPage, from, to } = pageInfo

  if (total === 0) return null

  const pages = []
  const maxButtons = 5
  let start = Math.max(1, page - Math.floor(maxButtons / 2))
  let end   = Math.min(totalPages, start + maxButtons - 1)
  if (end - start < maxButtons - 1) start = Math.max(1, end - maxButtons + 1)

  for (let i = start; i <= end; i++) pages.push(i)

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-gray-100 dark:border-slate-700">
      <p className="text-xs text-gray-400 dark:text-slate-500">
        Showing <span className="font-semibold text-gray-600 dark:text-slate-300">{from}–{to}</span> of{' '}
        <span className="font-semibold text-gray-600 dark:text-slate-300">{total}</span> orders
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="btn-ghost px-2 py-1 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ‹ Prev
        </button>
        {start > 1 && <span className="px-1 text-gray-400 text-xs">…</span>}
        {pages.map(p => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              p === page
                ? 'bg-brand text-white'
                : 'text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700'
            }`}
          >
            {p}
          </button>
        ))}
        {end < totalPages && <span className="px-1 text-gray-400 text-xs">…</span>}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="btn-ghost px-2 py-1 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next ›
        </button>
      </div>
    </div>
  )
}
