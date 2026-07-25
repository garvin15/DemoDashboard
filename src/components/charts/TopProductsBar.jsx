import { Bar } from 'react-chartjs-2'
import { useTheme } from '../../store/ThemeContext'

export default function TopProductsBar({ data }) {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#334155' : '#E5E7EB'

  const options = {
    indexAxis: 'y',   // horizontal bar
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { callback: (v) => `$${(v / 1000).toFixed(0)}k` },
      },
      y: { grid: { display: false } },
    },
  }

  return (
    <div className="card card-accent p-4">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-4">Top 5 Products by Revenue</h3>
      <div className="h-56">
        <Bar data={data} options={options} key={theme} />
      </div>
    </div>
  )
}
