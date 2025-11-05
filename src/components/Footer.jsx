import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  const navigate = useNavigate()

  const handleNavClick = (e, hash) => {
    e.preventDefault()
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          const offset = 80
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - offset
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
        }
      }, 100)
    } else {
      const element = document.getElementById(hash)
      if (element) {
        const offset = 80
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
    <footer className="relative bg-gradient-to-t from-black via-black to-transparent border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/logo.png" 
                alt="VisionX KPK Logo" 
                className="h-12 w-12 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              <h3 className="text-2xl font-bold gradient-text">VisionX KPK</h3>
            </div>
            <p className="text-white/60">
              Empowering communities to report, visualize, and solve school infrastructure challenges.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleNavClick(e, 'about')}
                  className="text-white/60 hover:text-primary-start transition-colors cursor-pointer"
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#impact" 
                  onClick={(e) => handleNavClick(e, 'impact')}
                  className="text-white/60 hover:text-primary-start transition-colors cursor-pointer"
                >
                  Impact
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="text-white/60 hover:text-primary-start transition-colors cursor-pointer"
                >
                  Contact
                </a>
              </li>
              <li>
                <Link to="/signup" className="text-white/60 hover:text-primary-start transition-colors">
                  Sign Up
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-start/20 transition-colors">
                <FaFacebook className="text-white/80 text-lg" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-start/20 transition-colors">
                <FaTwitter className="text-white/80 text-lg" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-start/20 transition-colors">
                <FaInstagram className="text-white/80 text-lg" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/60">
          <p>&copy; 2024 VisionX KPK. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

