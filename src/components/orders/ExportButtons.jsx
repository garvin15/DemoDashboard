import { toast } from '../ui/Toast'
import { exportExcel } from '../../lib/exportExcel'
import { exportPdf } from '../../lib/exportPdf'

export default function ExportButtons({ rows, filterSummary }) {
  async function handleExcel() {
    if (!rows.length) { toast.error('No rows to export'); return }
    try {
      await exportExcel(rows)
      toast.success(`Exported ${rows.length} rows to Excel`)
    } catch (e) {
      console.error(e)
      toast.error('Excel export failed')
    }
  }

  async function handlePdf() {
    if (!rows.length) { toast.error('No rows to export'); return }
    try {
      await exportPdf(rows, filterSummary)
      toast.success(`Exported ${rows.length} rows to PDF`)
    } catch (e) {
      console.error(e)
      toast.error('PDF export failed')
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button onClick={handleExcel} className="btn-secondary text-xs flex items-center gap-1.5">
        📊 Excel
      </button>
      <button onClick={handlePdf} className="btn-secondary text-xs flex items-center gap-1.5">
        📄 PDF
      </button>
    </div>
  )
}
