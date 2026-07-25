import { useState, useMemo } from 'react'

export function useTableControls(orders) {
  const [search, setSearch]     = useState('')
  const [category, setCategory] = useState('')   // '' = all
  const [status, setStatus]     = useState('')   // '' = all
  const [sortKey, setSortKey]   = useState('orderDate')
  const [sortDir, setSortDir]   = useState('desc')  // 'asc' | 'desc'
  const [page, setPage]         = useState(1)
  const [perPage, setPerPage]   = useState(10)

  // Reset to page 1 whenever filters change
  // (done inside each setter wrapper)

  const setSearchW    = (v) => { setSearch(v);    setPage(1) }
  const setCategoryW  = (v) => { setCategory(v);  setPage(1) }
  const setStatusW    = (v) => { setStatus(v);    setPage(1) }
  const setPerPageW   = (v) => { setPerPage(v);   setPage(1) }

  function toggleSort(key) {
    if (key === sortKey) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  const filtered = useMemo(() => {
    let result = orders

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(o =>
        o.productName.toLowerCase().includes(q) ||
        o.sku.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.tracking.toLowerCase().includes(q)
      )
    }

    if (category) result = result.filter(o => o.category === category)
    if (status)   result = result.filter(o => o.status === status)

    // Sort
    result = [...result].sort((a, b) => {
      let av = a[sortKey] ?? ''
      let bv = b[sortKey] ?? ''
      if (typeof av === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av
      }
      av = String(av).toLowerCase()
      bv = String(bv).toLowerCase()
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
    })

    return result
  }, [orders, search, category, status, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const safePage   = Math.min(page, totalPages)

  const visibleRows = useMemo(
    () => filtered.slice((safePage - 1) * perPage, safePage * perPage),
    [filtered, safePage, perPage]
  )

  const pageInfo = {
    page: safePage,
    totalPages,
    total: filtered.length,
    perPage,
    from: filtered.length === 0 ? 0 : (safePage - 1) * perPage + 1,
    to: Math.min(safePage * perPage, filtered.length),
  }

  return {
    // State values
    search, category, status, sortKey, sortDir, page: safePage, perPage,
    // Setters
    setSearch: setSearchW,
    setCategory: setCategoryW,
    setStatus: setStatusW,
    setPage,
    setPerPage: setPerPageW,
    toggleSort,
    // Derived data
    visibleRows,
    filtered,   // expose for export
    pageInfo,
  }
}
