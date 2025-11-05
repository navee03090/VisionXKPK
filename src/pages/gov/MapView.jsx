import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyD34G0ExmUbu2LPYz8UGHH_cBP4Ys7o3mg'

const MapView = () => {
  const [searchParams] = useSearchParams()
  const mapRef = useRef(null)
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedReport, setSelectedReport] = useState(null)
  const [mapCenter, setMapCenter] = useState({ lat: 34.5, lng: 72.5 }) // KPK approximate center
  const [zoom, setZoom] = useState(8)

  useEffect(() => {
    fetchReports()
  }, [])

  useEffect(() => {
    // Check if we have URL parameters for centering on a specific report
    const lat = searchParams.get('lat')
    const lng = searchParams.get('lng')
    const reportId = searchParams.get('reportId')

    if (lat && lng) {
      const centerLat = parseFloat(lat)
      const centerLng = parseFloat(lng)
      const position = { lat: centerLat, lng: centerLng }
      
      setMapCenter(position)
      setZoom(16) // Zoom in closer when viewing specific report

      // Wait for map to load, then pan and select report
      const timer = setTimeout(() => {
        if (mapRef.current) {
          mapRef.current.panTo(position)
          mapRef.current.setZoom(16)
        }

        // Find and select the report if reportId is provided
        if (reportId && reports.length > 0) {
          const report = reports.find(r => r.id === reportId)
          if (report) {
            setSelectedReport(report)
            // Ensure map is centered and zoomed
            if (mapRef.current) {
              mapRef.current.setCenter(position)
              mapRef.current.setZoom(16)
            }
          }
        }
      }, 500)

      return () => clearTimeout(timer)
    }
  }, [searchParams, reports])

  const fetchReports = async () => {
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .not('latitude', 'is', null)
        .not('longitude', 'is', null)

      if (error) throw error
      setReports(data || [])
      
      if (data && data.length > 0) {
        // Center map on first report or average of all reports
        const avgLat = data.reduce((sum, r) => sum + r.latitude, 0) / data.length
        const avgLng = data.reduce((sum, r) => sum + r.longitude, 0) / data.length
        setMapCenter({ lat: avgLat, lng: avgLng })
      }
      
      setLoading(false)
    } catch (error) {
      console.error('Error fetching reports:', error)
      setLoading(false)
    }
  }

  const getMarkerColor = (status) => {
    switch (status) {
      case 'pending':
        return '#eab308' // yellow
      case 'in_progress':
        return '#3b82f6' // blue
      case 'resolved':
        return '#22c55e' // green
      default:
        return '#6b7280' // gray
    }
  }

  const mapContainerStyle = {
    width: '100%',
    height: '600px'
  }

  const mapOptions = {
    styles: [
      {
        featureType: 'all',
        elementType: 'all',
        stylers: [{ invert_lightness: true }, { saturation: -80 }, { lightness: 10 }]
      }
    ],
    disableDefaultUI: false,
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: true
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 border-4 border-primary-start border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white/60">Loading map...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold gradient-text mb-2">Map View</h2>
        <p className="text-white/60">Visualize all reports on an interactive map</p>
      </div>

      <div className="glass-strong rounded-xl p-4 overflow-hidden">
        <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY}>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={mapCenter}
            zoom={zoom}
            options={mapOptions}
            onLoad={(map) => {
              mapRef.current = map
              
              // Handle URL parameters on map load
              const lat = searchParams.get('lat')
              const lng = searchParams.get('lng')
              const reportId = searchParams.get('reportId')
              
              if (lat && lng) {
                const position = { lat: parseFloat(lat), lng: parseFloat(lng) }
                setTimeout(() => {
                  map.panTo(position)
                  map.setZoom(16)
                  
                  if (reportId && reports.length > 0) {
                    const report = reports.find(r => r.id === reportId)
                    if (report) {
                      setSelectedReport(report)
                    }
                  }
                }, 300)
              }
            }}
          >
            {reports.map((report) => {
              const isSelected = selectedReport?.id === report.id
              const iconConfig = window.google?.maps ? {
                path: window.google.maps.SymbolPath.CIRCLE,
                scale: isSelected ? 12 : 8, // Larger marker for selected report
                fillColor: getMarkerColor(report.status),
                fillOpacity: isSelected ? 1 : 0.8,
                strokeColor: isSelected ? '#00C9A7' : '#ffffff',
                strokeWeight: isSelected ? 3 : 2
              } : undefined
              
              return (
                <Marker
                  key={report.id}
                  position={{ lat: report.latitude, lng: report.longitude }}
                  icon={iconConfig}
                  onClick={() => {
                    setSelectedReport(report)
                    // Center map on clicked marker
                    if (mapRef.current) {
                      mapRef.current.panTo({ lat: report.latitude, lng: report.longitude })
                      mapRef.current.setZoom(16)
                    }
                  }}
                  animation={window.google?.maps?.Animation?.DROP}
                />
              )
            })}

            {selectedReport && (
              <InfoWindow
                position={{ lat: selectedReport.latitude, lng: selectedReport.longitude }}
                onCloseClick={() => setSelectedReport(null)}
                options={{
                  pixelOffset: window.google?.maps 
                    ? new window.google.maps.Size(0, -40) 
                    : { width: 0, height: -40 }
                }}
              >
                <div className="text-black p-3 max-w-xs">
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{selectedReport.title}</h3>
                  <p className="text-sm text-gray-700 mb-2 line-clamp-2">{selectedReport.description}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded font-semibold ${
                        selectedReport.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        selectedReport.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {selectedReport.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-600"><strong>Location:</strong> {selectedReport.location}</p>
                    {selectedReport.school_name && (
                      <p className="text-gray-600"><strong>School:</strong> {selectedReport.school_name}</p>
                    )}
                    <p className="text-gray-500 text-xs mt-2">
                      {selectedReport.latitude?.toFixed(6)}, {selectedReport.longitude?.toFixed(6)}
                    </p>
                  </div>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </div>

      {/* Legend */}
      <div className="glass-strong rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4 gradient-text-secondary">Legend</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
            <span className="text-white/80">Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            <span className="text-white/80">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="text-white/80">Resolved</span>
          </div>
        </div>
        <p className="text-white/60 text-sm mt-4">
          Total reports on map: <span className="text-primary-start font-semibold">{reports.length}</span>
        </p>
      </div>
    </div>
  )
}

export default MapView

