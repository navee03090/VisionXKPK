import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const Profile = ({ user }) => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    setLoading(true)
    await supabase.auth.signOut()
    navigate('/')
    window.location.reload()
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-white/60">Loading profile...</p>
      </div>
    )
  }

  const userRole = user.user_metadata?.role || 'N/A'
  const userName = user.user_metadata?.name || 'User'
  const userEmail = user.email || 'N/A'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold gradient-text mb-8">Profile</h2>

      <div className="glass-strong rounded-xl p-8 space-y-6">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-start to-primary-end flex items-center justify-center text-3xl font-bold text-black">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-2xl font-bold gradient-text">{userName}</h3>
            <p className="text-white/60">{userEmail}</p>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-white/10">
          <div>
            <label className="text-sm font-medium text-white/60">Role</label>
            <p className="text-white font-semibold mt-1 capitalize">{userRole}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-white/60">User ID</label>
            <p className="text-white/80 font-mono text-sm mt-1 break-all">{user.id}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-white/60">Account Created</label>
            <p className="text-white/80 mt-1">
              {new Date(user.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          disabled={loading}
          className="w-full py-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 font-semibold hover:bg-red-500/30 transition-colors disabled:opacity-50"
        >
          {loading ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    </motion.div>
  )
}

export default Profile

