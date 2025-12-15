import React, { useState, useEffect, useCallback } from 'react'
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api'

const containerStyle = {
  width: '100%',
  height: '60vh'
}

export default function Map() {
  const [position, setPosition] = useState(null)

  useEffect(() => {
    if (!('geolocation' in navigator)) return
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude })
      },
      (err) => {
        console.error('Geolocation error', err)
      },
      { enableHighAccuracy: true }
    )
  }, [])

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY || ''
  })

  if (loadError) return <div>Error loading maps</div>
  if (!isLoaded) return <div>Loading maps...</div>

  return (
    <div>
      <GoogleMap mapContainerStyle={containerStyle} center={position || { lat: 0, lng: 0 }} zoom={position ? 14 : 2}>
        {position && <Marker position={position} />}
      </GoogleMap>
    </div>
  )
}
