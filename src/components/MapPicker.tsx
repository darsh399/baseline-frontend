import React, { useState, useCallback } from 'react'
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api'

const containerStyle = { width: '100%', height: '320px', borderRadius: 8 }

type Position = { lat: number; lng: number }

export default function MapPicker({ center, onChange }: { center?: Position; onChange: (pos: Position) => void }) {
  const [marker, setMarker] = useState<Position | null>(center || null)
  const { isLoaded, loadError } = useLoadScript({ googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY || '' })

  const handleClick = useCallback((ev: any) => {
    const pos = { lat: ev.latLng.lat(), lng: ev.latLng.lng() }
    setMarker(pos)
    onChange(pos)
  }, [onChange])

  const onMarkerDragEnd = useCallback((ev: any) => {
    const pos = { lat: ev.latLng.lat(), lng: ev.latLng.lng() }
    setMarker(pos)
    onChange(pos)
  }, [onChange])

  if (loadError) return <div>Error loading maps</div>
  if (!isLoaded) return <div>Loading map...</div>

  return (
    <div className="map-picker">
      <GoogleMap mapContainerStyle={containerStyle} center={marker || center || { lat: 20, lng: 0 }} zoom={marker ? 16 : 2} onClick={handleClick}>
        {marker && <Marker position={marker} draggable onDragEnd={onMarkerDragEnd} />}
      </GoogleMap>
      <div style={{ fontSize: '.9rem', color: '#6b7280', marginTop: 8 }}>
        Click on the map to place the marker. Drag the marker to adjust.
      </div>
    </div>
  )
}
