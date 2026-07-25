import { Bar } from 'react-chartjs-2'
import { useTheme } from '../../store/ThemeContext'

export default function CategoryBar({ data }) {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#334155' : '#E5E7EB'

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: gridColor }, ticks: { stepSize: 1 } },
    },
  }

  return (
    <div className="card card-accent p-4">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-4">Orders by Category</h3>
      <div className="h-56">
        <Bar data={data} options={options} key={theme} />
      </div>
    </div>
  )
}
