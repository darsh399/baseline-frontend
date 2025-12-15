import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchDoctors } from '../store/slices/doctorsSlice'
import { checkIn } from '../store/slices/visitsSlice'

export default function MRDashboard() {
  const dispatch = useAppDispatch()
  const doctors = useAppSelector((s: any) => s.doctors.items)

  useEffect(() => { dispatch(fetchDoctors() as any) }, [dispatch])

  const doCheckIn = async (doctorId: string) => {
    if (!('geolocation' in navigator)) return alert('Geolocation not supported')
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const payload = { doctorId, visitLocation: { lat: pos.coords.latitude, lng: pos.coords.longitude } }
      const res: any = await dispatch(checkIn(payload) as any)
      if (res.payload) {
        if (res.payload.isLocationMatched) alert('🟢 Check-in successful (location matched)')
        else alert('🔴 Location mismatch — check-in recorded but not matched')
      }
    }, (err) => { console.error(err); alert('Could not get location') }, { enableHighAccuracy: true })
  }

  return (
    <div>
      <h2>MR Dashboard</h2>
      <section>
        <h3>Assigned Doctors</h3>
        <ul>
          {doctors?.map((d: any) => (
            <li key={d._id}>
              {d.name} — {d.hospital}
              <button onClick={() => doCheckIn(d._id)} style={{ marginLeft: 8 }}>Check-in</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
