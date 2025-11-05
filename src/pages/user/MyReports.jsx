import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { motion } from 'framer-motion'
import { formatDate, getStatusBadgeStyle } from '../../lib/utils'
import ReportModal from '../../components/ReportModal'
import { HiOutlineVideoCamera } from 'react-icons/hi2'

const MyReports = () => {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedReport, setSelectedReport] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .eq('submitted_by', user.id)
        .order('created_at', { ascending: false })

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

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 border-4 border-primary-start border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white/60">Loading reports...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold gradient-text mb-2">My Reports</h2>
        <p className="text-white/60">View and manage all your submitted reports</p>
      </div>

      {reports.length === 0 ? (
        <div className="glass-strong rounded-xl p-12 text-center">
          <p className="text-white/60 text-lg mb-4">No reports submitted yet</p>
          <a
            href="/user-dashboard/submit-report"
            className="inline-block px-6 py-3 bg-gradient-to-r from-primary-start to-primary-end rounded-lg font-semibold text-black hover:shadow-lg transition-all"
          >
            Submit Your First Report
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-strong rounded-xl p-6 card-hover"
            >
              {report.media_urls && report.media_urls.length > 0 && (
                <div className="mb-4">
                  {report.media_urls[0].includes('image') || report.media_urls[0].match(/\.(jpg|jpeg|png|gif)$/i) ? (
                    <img
                      src={report.media_urls[0]}
                      alt={report.title}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-40 bg-white/5 rounded-lg flex items-center justify-center">
                      <HiOutlineVideoCamera className="text-4xl text-white/60" />
                    </div>
                  )}
                </div>
              )}
              
              <h3 className="text-xl font-bold mb-2 gradient-text-secondary">{report.title}</h3>
              <p className="text-white/70 text-sm mb-4 line-clamp-2">{report.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeStyle(report.status)}`}>
                  {report.status.replace('_', ' ').toUpperCase()}
                </span>
                <span className="text-white/60 text-xs">{formatDate(report.created_at)}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleView(report)}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-start to-primary-end rounded-lg text-black font-semibold hover:shadow-lg transition-all text-sm"
                >
                  View
                </button>
                <button
                  onClick={() => handleDelete(report.id)}
                  className="px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-500/30 transition-colors text-sm"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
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

export default MyReports

