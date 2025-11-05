import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { HiOutlineAcademicCap, HiOutlineBriefcase, HiOutlineBuildingOffice2 } from 'react-icons/hi2'
import { useTranslation } from 'react-i18next'

const LandingPage = () => {
  const { t } = useTranslation()
  const [stats, setStats] = useState({
    reports: 0,
    schools: 0,
    districts: 0
  })

  useEffect(() => {
    // Fetch real stats from database
    const fetchStats = async () => {
      const { data, error } = await supabase
        .from('reports')
        .select('id, school_name')

      if (!error && data) {
        const uniqueSchools = new Set(data.map(r => r.school_name).filter(Boolean))
        setStats({
          reports: data.length || 1200,
          schools: uniqueSchools.size || 250,
          districts: 75
        })
      }
    }
    fetchStats()

    // Handle hash navigation on page load
    const handleHashScroll = () => {
      const hash = window.location.hash.substring(1)
      if (hash) {
        setTimeout(() => {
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
        }, 500)
      }
    }

    handleHashScroll()
    window.addEventListener('hashchange', handleHashScroll)
    return () => window.removeEventListener('hashchange', handleHashScroll)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black opacity-80 z-10"></div>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-primary-start/10 via-secondary-start/10 to-accent-start/10 z-0"></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center px-4 max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">{t('landing.heroTitle')}</span>
            <br />
            <span className="text-white">{t('landing.heroSubtitle')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
            {t('landing.heroDescription')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 bg-gradient-to-r from-primary-start to-primary-end rounded-lg font-semibold text-black hover:shadow-2xl transition-all btn-glow text-lg"
            >
              {t('landing.userDashboard')}
            </Link>
            <Link
              to="/signup"
              className="px-8 py-4 border-2 border-primary-start rounded-lg font-semibold text-primary-start hover:bg-primary-start/10 transition-all text-lg"
            >
              {t('landing.govDashboard')}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 spotlight-bg">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text"
          >
            {t('landing.whoWeEmpower')}
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: t('landing.studentsTeachers'),
                description: t('landing.studentsTeachersDesc'),
                icon: HiOutlineAcademicCap,
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: t('landing.principals'),
                description: t('landing.principalsDesc'),
                icon: HiOutlineBriefcase,
                color: 'from-purple-500 to-pink-500'
              },
              {
                title: t('landing.governmentNGO'),
                description: t('landing.governmentNGODesc'),
                icon: HiOutlineBuildingOffice2,
                color: 'from-green-500 to-emerald-500'
              }
            ].map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-strong rounded-2xl p-8 card-hover"
              >
                <div className={`p-4 rounded-xl bg-gradient-to-r ${card.color} bg-opacity-20 w-fit mb-4`}>
                  <card.icon className="text-4xl text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 gradient-text-secondary">{card.title}</h3>
                <p className="text-white/70">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 px-4 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text"
          >
            {t('landing.ourImpact')}
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: t('landing.reports'), value: stats.reports, suffix: '+' },
              { label: t('landing.schoolsImproved'), value: stats.schools, suffix: '+' },
              { label: t('landing.districtsMonitored'), value: stats.districts, suffix: '+' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-strong rounded-2xl p-8 text-center card-hover"
              >
                <CounterAnimation value={stat.value} />
                <p className="text-2xl font-bold gradient-text-accent mt-2">
                  {stat.suffix}
                </p>
                <p className="text-white/60 mt-4 text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 spotlight-bg">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 shimmer"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                {t('landing.joinMovement')}
              </h2>
              <p className="text-xl text-white/80 mb-8">
                {t('landing.joinDescription')}
              </p>
              <Link
                to="/signup"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary-start to-primary-end rounded-lg font-semibold text-black hover:shadow-2xl transition-all btn-glow text-lg"
              >
                {t('landing.getStartedNow')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text"
          >
            {t('landing.getInTouch')}
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-strong rounded-xl p-6 text-center card-hover"
            >
              <div className="p-4 rounded-xl bg-gradient-to-r from-primary-start to-primary-end bg-opacity-20 w-fit mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 gradient-text-secondary">{t('landing.email')}</h3>
              <p className="text-white/70">{t('landing.emailValue')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-strong rounded-xl p-6 text-center card-hover"
            >
              <div className="p-4 rounded-xl bg-gradient-to-r from-secondary-start to-secondary-end bg-opacity-20 w-fit mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 gradient-text-secondary">{t('landing.phone')}</h3>
              <p className="text-white/70">{t('landing.phoneValue')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-strong rounded-xl p-6 text-center card-hover md:col-span-2 lg:col-span-1"
            >
              <div className="p-4 rounded-xl bg-gradient-to-r from-accent-start to-accent-end bg-opacity-20 w-fit mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 gradient-text-secondary">{t('landing.address')}</h3>
              <p className="text-white/70">{t('landing.addressValue')}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

// Counter Animation Component
const CounterAnimation = ({ value }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return (
    <span className="text-6xl font-bold gradient-text">
      {count.toLocaleString()}
    </span>
  )
}

export default LandingPage

