import { Doughnut } from 'react-chartjs-2'
import { useTheme } from '../../store/ThemeContext'

export default function StatusDoughnut({ data }) {
  const { theme } = useTheme()
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { boxWidth: 10, padding: 12, font: { size: 10 } },
      },
    },
  }

  return (
    <div className="card card-accent p-4">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-4">Orders by Status</h3>
      <div className="h-56">
        <Doughnut data={data} options={options} key={theme} />
      </div>
    </div>
  )
}
