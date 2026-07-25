import { Line } from 'react-chartjs-2'
import { useTheme } from '../../store/ThemeContext'

export default function RevenueTrend({ data }) {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#334155' : '#E5E7EB'

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `$${ctx.parsed.y.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
        },
      },
    },
    scales: {
      x: { grid: { color: gridColor }, ticks: { maxRotation: 0 } },
      y: {
        grid: { color: gridColor },
        ticks: {
          callback: (v) => `$${(v / 1000).toFixed(0)}k`,
        },
      },
    },
  }

  return (
    <div className="card card-accent p-4">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-4">Revenue Trend (14 days)</h3>
      <div className="h-56">
        <Line data={data} options={options} key={theme} />
      </div>
    </div>
  )
}
