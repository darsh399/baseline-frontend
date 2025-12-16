import React, { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchDoctors } from '../store/slices/doctorsSlice'
import { checkIn } from '../store/slices/visitsSlice'

type VisitTimeMap = {
  [doctorId: string]: string
}

export default function MRDashboard() {
  const dispatch = useAppDispatch()
  const doctors = useAppSelector((s: any) => s.doctors.items)

  const [visitedTimes, setVisitedTimes] = useState<VisitTimeMap>({})

  useEffect(() => {
    dispatch(fetchDoctors() as any)
  }, [dispatch])

  const doCheckIn = async (doctorId: string) => {
    if (!('geolocation' in navigator)) {
      return alert('Geolocation not supported')
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const payload = {
          doctorId,
          visitLocation: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          }
        }

        const res: any = await dispatch(checkIn(payload) as any)

        if (res.payload) {
          if (res.payload.isLocationMatched) {
            // ✅ Update visit time ONLY on successful match
            setVisitedTimes((prev) => ({
              ...prev,
              [doctorId]: new Date().toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
              })
            }))

            alert('🟢 Check-in successful (location matched)')
          } else {
            alert('🔴 Location mismatch — check-in recorded but not matched')
          }
        }
      },
      () => alert('Could not get location'),
      { enableHighAccuracy: true }
    )
  }

  return (
    <div className="container">
      <h2 className="page-title">MR Dashboard</h2>

      <div className="card shadow rounded-md">
        <h3 className="section-title">Assigned Doctors</h3>

        <div className="table-wrapper">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Hospital</th>
                <th>Longitude</th>
                <th>Latitude</th>
                <th>Visited Time</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {doctors?.map((d: any) => (
                <tr key={d._id}>
                  <td className="font-semibold">{d.name}</td>
                  <td>{d.hospital}</td>
                  <td>{d.location?.lng}</td>
                  <td>{d.location?.lat}</td>

                  {/* ✅ Show last matched visit time only */}
                  <td>
                    {visitedTimes[d._id] ? (
                      visitedTimes[d._id]
                    ) : (
                      <span style={{ color: '#9ca3af' }}>—</span>
                    )}
                  </td>

                  <td className="text-center">
                    <button
                      className="btn btn-primary btn-small"
                      onClick={() => doCheckIn(d._id)}
                    >
                      Check-in
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!doctors?.length && (
            <p className="empty-text">No doctors assigned</p>
          )}
        </div>
      </div>
    </div>
  )
}
