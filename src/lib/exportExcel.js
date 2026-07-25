export async function exportExcel(rows) {
  const XLSX = await import('xlsx')

  const data = rows.map(r => ({
    SKU:            r.sku,
    Product:        r.productName,
    Category:       r.category,
    Status:         r.status,
    'Price (USD)':  r.price,
    Qty:            r.quantity,
    Stock:          r.stock,
    'Order Total':  r.orderTotal,
    Customer:       r.customer,
    'Order Date':   r.orderDate,
    Payment:        r.paymentStatus,
    Courier:        r.courier,
    Tracking:       r.tracking,
    Priority:       r.priority,
  }))

  const ws = XLSX.utils.json_to_sheet(data)

  // Column widths
  ws['!cols'] = [
    { wch: 12 }, // SKU
    { wch: 28 }, // Product
    { wch: 14 }, // Category
    { wch: 13 }, // Status
    { wch: 12 }, // Price
    { wch: 6  }, // Qty
    { wch: 8  }, // Stock
    { wch: 14 }, // Order Total
    { wch: 22 }, // Customer
    { wch: 13 }, // Order Date
    { wch: 10 }, // Payment
    { wch: 8  }, // Courier
    { wch: 16 }, // Tracking
    { wch: 10 }, // Priority
  ]

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Orders')

  const dateStr = new Date().toISOString().slice(0, 10)
  XLSX.writeFile(wb, `orders-${dateStr}.xlsx`)
}
