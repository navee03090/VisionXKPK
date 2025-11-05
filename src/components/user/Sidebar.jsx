import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { HiOutlineViewGrid, HiOutlinePlusCircle, HiOutlineDocumentText, HiOutlineUser } from 'react-icons/hi'
import { HiBars3 } from 'react-icons/hi2'

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768)
    }
    checkDesktop()
    window.addEventListener('resize', checkDesktop)
    return () => window.removeEventListener('resize', checkDesktop)
  }, [])

  const menuItems = [
    { path: '/user-dashboard', label: 'Dashboard', icon: HiOutlineViewGrid },
    { path: '/user-dashboard/submit-report', label: 'Submit Report', icon: HiOutlinePlusCircle },
    { path: '/user-dashboard/my-reports', label: 'My Reports', icon: HiOutlineDocumentText },
    { path: '/user-dashboard/profile', label: 'Profile', icon: HiOutlineUser }
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 glass rounded-lg"
      >
        <HiBars3 className="text-2xl text-white" />
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isOpen || isDesktop ? 0 : -300 }}
        className="fixed left-0 top-0 h-full w-64 glass-strong z-40 md:translate-x-0 transition-transform"
      >
        <div className="p-6 h-full flex flex-col">
          <div className="mb-8">
            <h2 className="text-2xl font-bold gradient-text">VisionX KPK</h2>
            <p className="text-white/60 text-sm mt-1">User Dashboard</p>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                end={item.path === '/user-dashboard'}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-start/20 to-primary-end/20 border border-primary-start/30'
                      : 'hover:bg-white/5'
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                <item.icon className="text-xl text-white/80" />
                <span className="text-white/80 font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </motion.aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default Sidebar

