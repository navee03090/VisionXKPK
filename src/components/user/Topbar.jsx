import { motion } from 'framer-motion'

const Topbar = ({ user }) => {
  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  const userName = user?.user_metadata?.name || 'User'

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-strong border-b border-white/10 p-4 md:p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {greeting()}, <span className="gradient-text">{userName}</span>
          </h1>
          <p className="text-white/60 mt-1">Welcome back to VisionX KPK</p>
        </div>
      </div>
    </motion.div>
  )
}

export default Topbar

