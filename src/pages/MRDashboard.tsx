import React, { useEffect, useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchDoctors } from '../store/slices/doctorsSlice'
import { checkIn, fetchVisitsForMr } from '../store/slices/visitsSlice'

export default function MRDashboard() {
  const dispatch = useAppDispatch()
  const doctors = useAppSelector((s: any) => s.doctors.items)
  const visits = useAppSelector((s: any) => s.visits.items)
  const user = useAppSelector((s: any) => s.auth.user)

  useEffect(() => {
    dispatch(fetchDoctors() as any)
    if (user?.id) dispatch(fetchVisitsForMr(user.id) as any)
  }, [dispatch, user?.id])

  const lastVisitByDoctor = useMemo(() => {
    const map: any = {}

    visits
      ?.filter((v: any) => v.isLocationMatched)
      .sort(
        (a: any, b: any) =>
          new Date(b.timestamp).getTime() -
          new Date(a.timestamp).getTime()
      )
      .forEach((v: any) => {
        const id = v.doctorId?._id || v.doctorId
        if (!map[id]) {
          map[id] = new Date(v.timestamp).toLocaleString('en-IN')
        }
      })

    return map
  }, [visits])
 console.log({ lastVisitByDoctor }) 
  const doCheckIn = async (doctorId: string) => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const res: any = await dispatch(
          checkIn({
            doctorId,
            visitLocation: {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude
            }
          }) as any
        )

        if (res.payload?.isLocationMatched) {
          alert('🟢 Check-in successful')
          dispatch(fetchVisitsForMr(user.id) as any)
        } else {
          alert('🔴 Location mismatch')
        }
      },
      () => alert('Location error'),
      { enableHighAccuracy: true }
    )
  }

  return (
    <div className="container">
      <h2 className="page-title">MR Dashboard</h2>

      <table className="modern-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Hospital</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Last Visited</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {doctors?.map((d: any) => (
            <tr key={d._id}>
              <td>{d.name}</td>
              <td>{d.hospital}</td>
              <td>{d.location?.lat}</td>
              <td>{d.location?.lng}</td>
              <td>{lastVisitByDoctor[d._id] || '—'}</td>
              <td>
                <button onClick={() => doCheckIn(d._id)}>Check-in</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

