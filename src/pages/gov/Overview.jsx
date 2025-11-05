import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Bar, Doughnut } from 'react-chartjs-2'
import { defaultChartOptions, chartColors, createGradient } from '../../lib/chartConfig'
import { HiOutlineDocumentText, HiOutlineClock, HiOutlineRefresh, HiOutlineCheckCircle } from 'react-icons/hi'

const Overview = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  })
  const [categoryData, setCategoryData] = useState([])
  const [statusData, setStatusData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('*')

      if (error) throw error

      const total = data?.length || 0
      const pending = data?.filter(r => r.status === 'pending').length || 0
      const inProgress = data?.filter(r => r.status === 'in_progress').length || 0
      const resolved = data?.filter(r => r.status === 'resolved').length || 0

      setStats({ total, pending, inProgress, resolved })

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
      setStatusData([
        { name: 'Pending', value: pending, color: '#eab308' },
        { name: 'In Progress', value: inProgress, color: '#3b82f6' },
        { name: 'Resolved', value: resolved, color: '#22c55e' }
      ])

      setLoading(false)
    } catch (error) {
      console.error('Error fetching stats:', error)
      setLoading(false)
    }
  }

  const statCards = [
    { label: 'Total Reports', value: stats.total, color: 'from-blue-500 to-cyan-500', icon: HiOutlineDocumentText },
    { label: 'Pending', value: stats.pending, color: 'from-yellow-500 to-orange-500', icon: HiOutlineClock },
    { label: 'In Progress', value: stats.inProgress, color: 'from-purple-500 to-pink-500', icon: HiOutlineRefresh },
    { label: 'Resolved', value: stats.resolved, color: 'from-green-500 to-emerald-500', icon: HiOutlineCheckCircle }
  ]

  const categoryChartRef = useRef(null)
  const statusChartRef = useRef(null)

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text">Dashboard Overview</h2>
          <p className="text-white/60 mt-2">Monitor all reports across KPK</p>
        </div>
        <Link
          to="/gov-dashboard/reports"
          className="px-6 py-3 bg-gradient-to-r from-primary-start to-primary-end rounded-lg font-semibold text-black hover:shadow-lg transition-all btn-glow"
        >
          View All Reports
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
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color} bg-opacity-20`}>
                    <stat.icon className="text-2xl text-white" />
                  </div>
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${stat.color} opacity-20`}></div>
                </div>
                <p className="text-white/60 mb-2">{stat.label}</p>
                <p className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Chart */}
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

            {/* Status Chart */}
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
                        backgroundColor: statusData.map(item => item.color),
                        borderRadius: 12,
                        borderSkipped: false,
                        borderWidth: 2,
                        borderColor: statusData.map(item => item.color)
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
        </>
      )}
    </div>
  )
}

export default Overview

