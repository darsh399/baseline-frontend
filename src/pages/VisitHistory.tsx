import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchVisitsForMr } from '../store/slices/visitsSlice'

export default function VisitHistory() {
  const { mrId } = useParams()
  const dispatch = useAppDispatch()
  const visits = useAppSelector((s: any) => s.visits.items)

  useEffect(() => {
    if (mrId) dispatch(fetchVisitsForMr(mrId) as any)
  }, [dispatch, mrId])

  return (
    <div>
      <h2>Visit History</h2>
      <ul>
        {visits?.map((v: any) => (
          <li key={v._id}>
            {new Date(v.timestamp).toLocaleString()} — Doctor: {v.doctorId?.name || v.doctorId} — {v.isLocationMatched ? '🟢 Matched' : '🔴 Mismatch'}
            <div>Location: {v.visitLocation.lat}, {v.visitLocation.lng}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
