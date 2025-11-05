import { motion, AnimatePresence } from 'framer-motion'
import { formatDate, getStatusBadgeStyle, getCategoryColor } from '../lib/utils'
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'
import { HiOutlineMapPin } from 'react-icons/hi2'

const ReportModal = ({ report, onClose, onUpdate, canEdit = false }) => {
  const navigate = useNavigate()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [updating, setUpdating] = useState(false)

  const mediaUrls = report.media_urls || []
  const images = mediaUrls.filter(url => 
    url.match(/\.(jpg|jpeg|png|gif|webp)$/i) || url.includes('image')
  )
  const videos = mediaUrls.filter(url => 
    url.match(/\.(mp4|webm|ogg)$/i) || url.includes('video')
  )

  const handleStatusUpdate = async (newStatus) => {
    if (!canEdit) return
    
    setUpdating(true)
    try {
      const { error } = await supabase
        .from('reports')
        .update({ status: newStatus })
        .eq('id', report.id)

      if (error) throw error
      if (onUpdate) onUpdate()
      onClose()
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update status')
    } finally {
      setUpdating(false)
    }
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative glass-strong rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-colors"
          >
            ×
          </button>

          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-3xl font-bold gradient-text pr-8">{report.title}</h2>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusBadgeStyle(report.status)}`}>
                  {report.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-white/60">
                <span>Category: <span className="text-white capitalize">{report.category}</span></span>
                <span>Location: <span className="text-white">{report.location}</span></span>
                <span>School: <span className="text-white">{report.school_name || 'N/A'}</span></span>
                <span>Date: <span className="text-white">{formatDate(report.created_at)}</span></span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 gradient-text-secondary">Description</h3>
              <p className="text-white/80">{report.description}</p>
            </div>

            {/* Media Gallery */}
            {(images.length > 0 || videos.length > 0) && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 gradient-text-secondary">Media</h3>
                
                {images.length > 0 && (
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={images[currentImageIndex]}
                        alt={`Report image ${currentImageIndex + 1}`}
                        className="w-full h-auto rounded-lg max-h-96 object-contain bg-black/20"
                      />
                      {images.length > 1 && (
                        <>
                          <button
                            onClick={() => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
                          >
                            ‹
                          </button>
                          <button
                            onClick={() => setCurrentImageIndex((prev) => (prev + 1) % images.length)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
                          >
                            ›
                          </button>
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/50 text-white text-sm">
                            {currentImageIndex + 1} / {images.length}
                          </div>
                        </>
                      )}
                    </div>
                    {images.length > 1 && (
                      <div className="grid grid-cols-4 gap-2">
                        {images.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`rounded-lg overflow-hidden border-2 ${
                              idx === currentImageIndex ? 'border-primary-start' : 'border-transparent'
                            }`}
                          >
                            <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-20 object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {videos.length > 0 && (
                  <div className="space-y-4 mt-4">
                    {videos.map((video, idx) => (
                      <video
                        key={idx}
                        src={video}
                        controls
                        className="w-full rounded-lg"
                      >
                        Your browser does not support the video tag.
                      </video>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* GPS Coordinates */}
            {(report.latitude && report.longitude) && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold gradient-text-secondary">GPS Coordinates</h3>
                  {canEdit && (
                    <button
                      onClick={() => {
                        onClose()
                        navigate(`/gov-dashboard/map?lat=${report.latitude}&lng=${report.longitude}&reportId=${report.id}`)
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-secondary-start to-secondary-end rounded-lg text-white font-semibold hover:shadow-lg transition-all flex items-center gap-2 text-sm"
                    >
                      <HiOutlineMapPin className="text-lg" />
                      View on Map
                    </button>
                  )}
                </div>
                <p className="text-white/80 font-mono text-sm">
                  {report.latitude.toFixed(6)}, {report.longitude.toFixed(6)}
                </p>
              </div>
            )}

            {/* Status Update (for Government/NGO) */}
            {canEdit && ['government', 'ngo'].includes(report.submitted_by_role) && (
              <div className="pt-6 border-t border-white/10">
                <h3 className="text-lg font-semibold mb-4 gradient-text-secondary">Update Status</h3>
                <div className="flex gap-3">
                  {['pending', 'in_progress', 'resolved'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusUpdate(status)}
                      disabled={updating || report.status === status}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        report.status === status
                          ? 'bg-primary-start/20 border border-primary-start/30 text-primary-start'
                          : 'bg-white/5 hover:bg-white/10 text-white/80'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {status.replace('_', ' ').toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export default ReportModal

