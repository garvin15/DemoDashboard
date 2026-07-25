import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Tooltip, Legend, Filler,
} from 'chart.js'

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Tooltip, Legend, Filler,
)

// Global font defaults
ChartJS.defaults.font.family = "'Inter', system-ui, sans-serif"
ChartJS.defaults.font.size   = 11
ChartJS.defaults.color       = '#6B7280'
