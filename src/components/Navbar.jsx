import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

const Navbar = () => {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)

    // Check auth
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
    window.location.reload()
  }

  const handleNavClick = (e, hash) => {
    e.preventDefault()
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    } else {
      const element = document.getElementById(hash)
      if (element) {
        const offset = 80 // Account for fixed navbar
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/logo.png" 
              alt="VisionX KPK Logo" 
              className="h-10 w-10 object-contain"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
            <span className="text-2xl font-bold gradient-text">VisionX KPK</span>
          </Link>

          <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
            <a 
              href="#about" 
              onClick={(e) => handleNavClick(e, 'about')}
              className="text-white/80 hover:text-primary-start transition-colors cursor-pointer"
            >
              {t('nav.about')}
            </a>
            <a 
              href="#impact" 
              onClick={(e) => handleNavClick(e, 'impact')}
              className="text-white/80 hover:text-primary-start transition-colors cursor-pointer"
            >
              {t('nav.impact')}
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, 'contact')}
              className="text-white/80 hover:text-primary-start transition-colors cursor-pointer"
            >
              {t('nav.contact')}
            </a>
            <LanguageSwitcher />
            {user ? (
              <>
                {['government', 'ngo'].includes(user.user_metadata?.role) ? (
                  <Link
                    to="/gov-dashboard"
                    className="px-4 py-2 bg-gradient-to-r from-primary-start to-primary-end rounded-lg text-black font-semibold hover:shadow-lg transition-all"
                  >
                    {t('nav.dashboard')}
                  </Link>
                ) : (
                  <Link
                    to="/user-dashboard"
                    className="px-4 py-2 bg-gradient-to-r from-primary-start to-primary-end rounded-lg text-black font-semibold hover:shadow-lg transition-all"
                  >
                    {t('nav.dashboard')}
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {t('nav.signIn')}
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-gradient-to-r from-primary-start to-primary-end rounded-lg text-black font-semibold hover:shadow-lg transition-all"
                >
                  {t('nav.getStarted')}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar

