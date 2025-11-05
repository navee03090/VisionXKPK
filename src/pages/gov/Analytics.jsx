import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import { motion } from 'framer-motion'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import { defaultChartOptions, chartColors, createGradient } from '../../lib/chartConfig'

const Analytics = () => {
  const [timeSeriesData, setTimeSeriesData] = useState([])
  const [categoryData, setCategoryData] = useState([])
  const [statusData, setStatusData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) throw error

      // Time series data (by month)
      const monthlyData = {}
      data?.forEach(report => {
        const date = new Date(report.created_at)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1
      })

      setTimeSeriesData(Object.entries(monthlyData).map(([month, count]) => ({
        month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        reports: count
      })))

      // Category data
      const categoryCounts = {}
      data?.forEach(report => {
        categoryCounts[report.category] = (categoryCounts[report.category] || 0) + 1
      })
      setCategoryData(Object.entries(categoryCounts).map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value
      })))

      // Status data
      const statusCounts = {
        pending: data?.filter(r => r.status === 'pending').length || 0,
        in_progress: data?.filter(r => r.status === 'in_progress').length || 0,
        resolved: data?.filter(r => r.status === 'resolved').length || 0
      }
      setStatusData([
        { name: 'Pending', value: statusCounts.pending },
        { name: 'In Progress', value: statusCounts.in_progress },
        { name: 'Resolved', value: statusCounts.resolved }
      ])

      setLoading(false)
    } catch (error) {
      console.error('Error fetching analytics:', error)
      setLoading(false)
    }
  }

  const lineChartRef = useRef(null)
  const categoryChartRef = useRef(null)
  const statusChartRef = useRef(null)

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 border-4 border-primary-start border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white/60">Loading analytics...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold gradient-text mb-2">Analytics</h2>
        <p className="text-white/60">Detailed insights and trends</p>
      </div>

      {/* Time Series Chart */}
      {timeSeriesData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-xl p-6"
        >
          <h3 className="text-xl font-bold mb-6 gradient-text-secondary">Reports Over Time</h3>
          <div className="h-[350px]">
            <Line
              ref={lineChartRef}
              data={{
                labels: timeSeriesData.map(item => item.month),
                datasets: [{
                  label: 'Reports',
                  data: timeSeriesData.map(item => item.reports),
                  borderColor: chartColors.primary[0],
                  backgroundColor: (context) => {
                    const ctx = context.chart.ctx
                    const gradient = createGradient(ctx, chartColors.primary[0], chartColors.primary[1] + '40')
                    return gradient
                  },
                  fill: true,
                  tension: 0.4,
                  borderWidth: 3,
                  pointRadius: 5,
                  pointHoverRadius: 7,
                  pointBackgroundColor: chartColors.primary[1],
                  pointBorderColor: chartColors.primary[0],
                  pointBorderWidth: 2,
                  pointHoverBackgroundColor: chartColors.primary[0],
                  pointHoverBorderColor: chartColors.primary[1],
                  pointHoverBorderWidth: 2
                }]
              }}
              options={{
                ...defaultChartOptions,
                elements: {
                  line: {
                    borderJoinStyle: 'round'
                  },
                  point: {
                    hoverRadius: 8
                  }
                },
                plugins: {
                  ...defaultChartOptions.plugins,
                  legend: {
                    display: false
                  }
                },
                interaction: {
                  intersect: false,
                  mode: 'index'
                }
              }}
            />
          </div>
        </motion.div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Pie Chart */}
        {categoryData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-strong rounded-xl p-6"
          >
            <h3 className="text-xl font-bold mb-6 gradient-text-secondary">Reports by Category</h3>
            <div className="h-[350px]">
              <Doughnut
                ref={categoryChartRef}
                data={{
                  labels: categoryData.map(item => item.name),
                  datasets: [{
                    data: categoryData.map(item => item.value),
                    backgroundColor: chartColors.category.slice(0, categoryData.length),
                    borderColor: 'rgba(0, 0, 0, 0.3)',
                    borderWidth: 2,
                    hoverOffset: 8
                  }]
                }}
                options={{
                  ...defaultChartOptions,
                  cutout: '60%',
                  plugins: {
                    ...defaultChartOptions.plugins,
                    legend: {
                      ...defaultChartOptions.plugins.legend,
                      position: 'bottom'
                    },
                    tooltip: {
                      ...defaultChartOptions.plugins.tooltip,
                      callbacks: {
                        label: (context) => {
                          const total = context.dataset.data.reduce((a, b) => a + b, 0)
                          const percentage = ((context.parsed / total) * 100).toFixed(0)
                          return `${context.label}: ${context.parsed} (${percentage}%)`
                        }
                      }
                    }
                  }
                }}
              />
            </div>
          </motion.div>
        )}

        {/* Status Bar Chart */}
        {statusData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-strong rounded-xl p-6"
          >
            <h3 className="text-xl font-bold mb-6 gradient-text-secondary">Reports by Status</h3>
            <div className="h-[350px]">
              <Bar
                ref={statusChartRef}
                data={{
                  labels: statusData.map(item => item.name),
                  datasets: [{
                    label: 'Reports',
                    data: statusData.map(item => item.value),
                    backgroundColor: [
                      chartColors.status.pending,
                      chartColors.status.inProgress,
                      chartColors.status.resolved
                    ],
                    borderRadius: 12,
                    borderSkipped: false,
                    borderWidth: 2,
                    borderColor: [
                      chartColors.status.pending,
                      chartColors.status.inProgress,
                      chartColors.status.resolved
                    ]
                  }]
                }}
                options={{
                  ...defaultChartOptions,
                  scales: {
                    ...defaultChartOptions.scales,
                    y: {
                      ...defaultChartOptions.scales.y,
                      beginAtZero: true
                    }
                  },
                  plugins: {
                    ...defaultChartOptions.plugins,
                    legend: {
                      display: false
                    }
                  }
                }}
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Analytics

