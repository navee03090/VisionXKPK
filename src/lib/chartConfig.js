import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

// Default chart options with dark theme
export const defaultChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#ffffff80',
        font: {
          family: 'Inter, sans-serif',
          size: 12
        },
        padding: 15,
        usePointStyle: true
      }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      titleColor: '#ffffff',
      bodyColor: '#ffffff',
      borderColor: 'rgba(0, 201, 167, 0.3)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
      displayColors: true,
      titleFont: {
        family: 'Poppins, sans-serif',
        size: 14,
        weight: 'bold'
      },
      bodyFont: {
        family: 'Inter, sans-serif',
        size: 12
      }
    }
  },
  scales: {
    x: {
      grid: {
        color: 'rgba(255, 255, 255, 0.1)',
        drawBorder: false
      },
      ticks: {
        color: '#ffffff80',
        font: {
          family: 'Inter, sans-serif',
          size: 12
        }
      }
    },
    y: {
      grid: {
        color: 'rgba(255, 255, 255, 0.1)',
        drawBorder: false
      },
      ticks: {
        color: '#ffffff80',
        font: {
          family: 'Inter, sans-serif',
          size: 12
        }
      }
    }
  }
}

// Chart colors matching the theme
export const chartColors = {
  primary: ['#00C9A7', '#92FE9D'],
  secondary: ['#6A11CB', '#2575FC'],
  accent: ['#FF6B6B', '#FFD93D'],
  status: {
    pending: '#eab308',
    inProgress: '#3b82f6',
    resolved: '#22c55e'
  },
  category: ['#00C9A7', '#92FE9D', '#6A11CB', '#2575FC', '#FF6B6B', '#FFD93D']
}

// Create gradient function
export const createGradient = (ctx, colorStart, colorEnd) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, 400)
  gradient.addColorStop(0, colorStart)
  gradient.addColorStop(1, colorEnd)
  return gradient
}

export default ChartJS

