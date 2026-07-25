export async function exportPdf(rows, filterSummary = '') {
  const { jsPDF } = await import('jspdf')
  const { default: autoTable } = await import('jspdf-autotable')

  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })

  // Header
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Dashboard Demo — Order Management Report', 14, 14)

  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(107, 114, 128)  // gray-500

  const generated = new Date().toLocaleString('en-US')
  const totalRevenue = rows
    .filter(r => r.status !== 'Cancelled' && r.status !== 'Returned')
    .reduce((s, r) => s + r.orderTotal, 0)
  const totalStr = `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`

  doc.text(`Generated: ${generated}`, 14, 20)
  doc.text(`${rows.length} rows${filterSummary ? '  |  ' + filterSummary : ''}  |  Revenue: ${totalStr}`, 14, 25)

  doc.setTextColor(0, 0, 0)

  autoTable(doc, {
    startY: 30,
    head: [['SKU', 'Product', 'Category', 'Status', 'Qty', 'Total', 'Customer', 'Date', 'Payment', 'Priority']],
    body: rows.map(r => [
      r.sku,
      r.productName,
      r.category,
      r.status,
      r.quantity,
      `$${r.orderTotal.toFixed(2)}`,
      r.customer,
      r.orderDate,
      r.paymentStatus,
      r.priority,
    ]),
    styles: { fontSize: 7, cellPadding: 2 },
    headStyles: {
      fillColor: [59, 130, 246],   // brand blue
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [249, 250, 251] },
    margin: { left: 14, right: 14 },
  })

  const dateStr = new Date().toISOString().slice(0, 10)
  doc.save(`orders-${dateStr}.pdf`)
}
