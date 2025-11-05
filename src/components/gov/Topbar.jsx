import { motion } from 'framer-motion'
import { supabase } from '../../lib/supabase'
import { useNavigate } from 'react-router-dom'

const Topbar = ({ user }) => {
  const navigate = useNavigate()
  const userName = user?.user_metadata?.name || 'User'
  const userRole = user?.user_metadata?.role || 'government'

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
    window.location.reload()
  }

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-strong border-b border-white/10 p-4 md:p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            <span className="gradient-text">{userName}</span>
          </h1>
          <p className="text-white/60 mt-1 capitalize">{userRole} Dashboard</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-colors text-sm"
        >
          Logout
        </button>
      </div>
    </motion.div>
  )
}

export default Topbar

