import { Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const ProtectedRoute = ({ children, allowedRoles }) => {
  const [user, setUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        setUser(session.user)
        const role = session.user.user_metadata?.role
        setUserRole(role)
        
        // Redirect based on role
        if (allowedRoles && !allowedRoles.includes(role)) {
          if (['government', 'ngo'].includes(role)) {
            window.location.href = '/gov-dashboard'
          } else {
            window.location.href = '/user-dashboard'
          }
        }
      }
      setLoading(false)
    }
    checkAuth()
  }, [allowedRoles])

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-start border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Checking access...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/signin" replace />
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute

