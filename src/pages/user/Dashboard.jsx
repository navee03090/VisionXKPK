import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { motion } from 'framer-motion'
import { Bar } from 'react-chartjs-2'
import { defaultChartOptions, chartColors, createGradient } from '../../lib/chartConfig'

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  })
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .eq('submitted_by', user.id)

      if (error) throw error

      const total = data?.length || 0
      const pending = data?.filter(r => r.status === 'pending').length || 0
      const inProgress = data?.filter(r => r.status === 'in_progress').length || 0
      const resolved = data?.filter(r => r.status === 'resolved').length || 0

      setStats({ total, pending, inProgress, resolved })

      // Chart data by category
      const categoryCounts = {}
      data?.forEach(report => {
        categoryCounts[report.category] = (categoryCounts[report.category] || 0) + 1
      })

      setChartData(Object.entries(categoryCounts).map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value
      })))

      setLoading(false)
    } catch (error) {
      console.error('Error fetching stats:', error)
      setLoading(false)
    }
  }

  const statCards = [
    { label: 'Total Reports', value: stats.total, color: 'from-blue-500 to-cyan-500' },
    { label: 'Pending', value: stats.pending, color: 'from-yellow-500 to-orange-500' },
    { label: 'In Progress', value: stats.inProgress, color: 'from-purple-500 to-pink-500' },
    { label: 'Resolved', value: stats.resolved, color: 'from-green-500 to-emerald-500' }
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text">Dashboard Overview</h2>
          <p className="text-white/60 mt-2">Track your reports and infrastructure issues</p>
        </div>
        <Link
          to="/user-dashboard/submit-report"
          className="px-6 py-3 bg-gradient-to-r from-primary-start to-primary-end rounded-lg font-semibold text-black hover:shadow-lg transition-all btn-glow"
        >
          + Add Report
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 border-4 border-primary-start border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading statistics...</p>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-strong rounded-xl p-6 card-hover"
              >
                <p className="text-white/60 mb-2">{stat.label}</p>
                <p className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Chart */}
          {chartData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-strong rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-4 gradient-text-secondary">Reports by Category</h3>
              <div className="h-[300px]">
                <Bar
                  data={{
                    labels: chartData.map(item => item.name),
                    datasets: [{
                      label: 'Reports',
                      data: chartData.map(item => item.value),
                      backgroundColor: (context) => {
                        const ctx = context.chart.ctx
                        return createGradient(ctx, chartColors.primary[0], chartColors.primary[1])
                      },
                      borderRadius: 8,
                      borderSkipped: false,
                      borderWidth: 0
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
        </>
      )}
    </div>
  )
}

export default Dashboard

