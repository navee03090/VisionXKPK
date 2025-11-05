import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { motion } from 'framer-motion'
import { formatDate, getStatusBadgeStyle } from '../../lib/utils'
import ReportModal from '../../components/ReportModal'
import { useNavigate } from 'react-router-dom'
import { HiOutlineMapPin } from 'react-icons/hi2'

const ReportsTable = () => {
  const navigate = useNavigate()
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedReport, setSelectedReport] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    fetchReports()
  }, [filter])

  const fetchReports = async () => {
    try {
      let query = supabase.from('reports').select('*').order('created_at', { ascending: false })
      
      if (filter !== 'all') {
        query = query.eq('status', filter)
      }

      const { data, error } = await query

      if (error) throw error
      setReports(data || [])
      setLoading(false)
    } catch (error) {
      console.error('Error fetching reports:', error)
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this report?')) return

    try {
      const { error } = await supabase
        .from('reports')
        .delete()
        .eq('id', id)

      if (error) throw error
      fetchReports()
    } catch (error) {
      console.error('Error deleting report:', error)
      alert('Failed to delete report')
    }
  }

  const handleView = (report) => {
    setSelectedReport(report)
    setShowModal(true)
  }

  const handleViewOnMap = (report) => {
    if (report.latitude && report.longitude) {
      // Navigate to map view with report coordinates
      navigate(`/gov-dashboard/map?lat=${report.latitude}&lng=${report.longitude}&reportId=${report.id}`)
    } else {
      alert('This report does not have GPS coordinates')
    }
  }

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('reports')
        .update({ status: newStatus })
        .eq('id', id)

      if (error) throw error
      fetchReports()
      if (showModal) {
        setShowModal(false)
        setSelectedReport(null)
      }
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update status')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text mb-2">All Reports</h2>
          <p className="text-white/60">View and manage all submitted reports</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-primary-start"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 border-4 border-primary-start border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading reports...</p>
        </div>
      ) : reports.length === 0 ? (
        <div className="glass-strong rounded-xl p-12 text-center">
          <p className="text-white/60 text-lg">No reports found</p>
        </div>
      ) : (
        <div className="glass-strong rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Title</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Reporter</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Location</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report, index) => (
                  <motion.tr
                    key={report.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-t border-white/10 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 text-white/90 font-medium">{report.title}</td>
                    <td className="px-6 py-4 text-white/70 capitalize">{report.category}</td>
                    <td className="px-6 py-4 text-white/70">{report.submitted_by_email || 'N/A'}</td>
                    <td className="px-6 py-4 text-white/70 capitalize">{report.submitted_by_role || 'N/A'}</td>
                    <td className="px-6 py-4 text-white/70">{report.location}</td>
                    <td className="px-6 py-4 text-white/70 text-sm">{formatDate(report.created_at)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeStyle(report.status)}`}>
                        {report.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2 flex-wrap">
                        <button
                          onClick={() => handleView(report)}
                          className="px-3 py-1 bg-gradient-to-r from-primary-start to-primary-end rounded text-black text-xs font-semibold hover:shadow-lg transition-all"
                        >
                          View
                        </button>
                        {report.latitude && report.longitude && (
                          <button
                            onClick={() => handleViewOnMap(report)}
                            className="px-3 py-1 bg-gradient-to-r from-secondary-start to-secondary-end rounded text-white text-xs font-semibold hover:shadow-lg transition-all flex items-center gap-1"
                            title="View on Map"
                          >
                            <HiOutlineMapPin className="text-sm" />
                            Map
                          </button>
                        )}
                        <select
                          value={report.status}
                          onChange={(e) => handleStatusUpdate(report.id, e.target.value)}
                          className="px-2 py-1 bg-white/5 border border-white/10 rounded text-white text-xs focus:outline-none focus:border-primary-start"
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                        </select>
                        <button
                          onClick={() => handleDelete(report.id)}
                          className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded text-red-400 text-xs hover:bg-red-500/30 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && selectedReport && (
        <ReportModal
          report={selectedReport}
          onClose={() => {
            setShowModal(false)
            setSelectedReport(null)
          }}
          onUpdate={fetchReports}
          canEdit={true}
        />
      )}
    </div>
  )
}

export default ReportsTable

