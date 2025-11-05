// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Get status color
export const getStatusColor = (status) => {
  switch (status) {
    case 'pending':
      return 'text-yellow-400'
    case 'in_progress':
      return 'text-blue-400'
    case 'resolved':
      return 'text-green-400'
    default:
      return 'text-gray-400'
  }
}

// Get status badge style
export const getStatusBadgeStyle = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
    case 'in_progress':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    case 'resolved':
      return 'bg-green-500/20 text-green-400 border-green-500/30'
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }
}

// Get category color
export const getCategoryColor = (category) => {
  const colors = {
    'infrastructure': 'from-blue-500 to-cyan-500',
    'sanitation': 'from-green-500 to-emerald-500',
    'safety': 'from-red-500 to-orange-500',
    'technology': 'from-purple-500 to-pink-500',
    'other': 'from-gray-500 to-slate-500'
  }
  return colors[category] || colors['other']
}

