import React, { useState, useCallback, useEffect } from 'react'
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api'

const containerStyle = {
  width: '100%',
  height: '320px',
  borderRadius: 8
}

type Position = { lat: number; lng: number }

export default function MapPicker({
  center,
  onChange
}: {
  center?: Position
  onChange: (pos: Position) => void
}) {
  const [marker, setMarker] = useState<Position | null>(null)

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY || ''
  })

  // 📍 Get current location on first load
  useEffect(() => {
    if (center) {
      setMarker(center)
      return
    }

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const current = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          }
          setMarker(current)
          onChange(current)
        },
        () => {
          // fallback if location denied
          setMarker({ lat: 20, lng: 0 })
        },
        { enableHighAccuracy: true }
      )
    } else {
      setMarker({ lat: 20, lng: 0 })
    }
  }, [center, onChange])

  const handleClick = useCallback(
    (ev: any) => {
      const pos = {
        lat: ev.latLng.lat(),
        lng: ev.latLng.lng()
      }
      setMarker(pos)
      onChange(pos)
    },
    [onChange]
  )

  const onMarkerDragEnd = useCallback(
    (ev: any) => {
      const pos = {
        lat: ev.latLng.lat(),
        lng: ev.latLng.lng()
      }
      setMarker(pos)
      onChange(pos)
    },
    [onChange]
  )

  if (loadError) return <div>Error loading maps</div>
  if (!isLoaded) return <div>Loading map...</div>

  return (
    <div className="map-picker">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={marker || center || { lat: 20, lng: 0 }}
        zoom={marker ? 16 : 2}
        onClick={handleClick}
      >
        {marker && (
          <Marker
            position={marker}
            draggable
            onDragEnd={onMarkerDragEnd}
          />
        )}
      </GoogleMap>

      <div style={{ fontSize: '.9rem', color: '#6b7280', marginTop: 8 }}>
        Current location loaded. Click or drag marker to adjust.
      </div>
    </div>
  )
}
