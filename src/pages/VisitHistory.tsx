import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchVisitsForMr, deleteVisit } from '../store/slices/visitsSlice'

export default function VisitHistory() {
  const { mrId } = useParams()
  const dispatch = useAppDispatch()
  const visits = useAppSelector((s: any) => s.visits.items) || []

  useEffect(() => {
    if (mrId) dispatch(fetchVisitsForMr(mrId) as any)
  }, [dispatch, mrId])

  const handleDelete = (visitId: string) => {
    console.log(`Attempting to delete visit with ID: ${visitId}`);
    const ok = window.confirm('Are you sure you want to delete this visit?')
    if (!ok) return
    dispatch(deleteVisit(visitId) as any)
  }

  return (
    <div className="visit-history-container">
      <h2 className="page-title">Visit History</h2>

      <table className="visit-history-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Doctor</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {visits.length > 0 ? (
            visits.map((v: any) => (
              <tr key={v._id}>
                <td>{new Date(v.timestamp).toLocaleString('en-IN')}</td>
                <td>{v.doctorId?.name || '—'}</td>
                <td className={v.isLocationMatched ? 'status-matched' : 'status-mismatch'}>
                  {v.isLocationMatched ? '🟢 Matched' : '🔴 Mismatch'}
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(v._id)}
                  >
                    DELETE ENTRY
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', padding: '10px' }}>
                No visits found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Inline CSS */}
      <style>{`
        .visit-history-container {
          max-width: 900px;
          margin: 20px auto;
          padding: 0 10px;
          font-family: Arial, sans-serif;
        }

        .page-title {
          text-align: center;
          margin-bottom: 20px;
          font-size: 24px;
        }

        .visit-history-table {
          width: 100%;
          border-collapse: collapse;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          border-radius: 8px;
          overflow: hidden;
        }

        .visit-history-table th,
        .visit-history-table td {
          border: 1px solid #ddd;
          padding: 12px 10px;
          text-align: left;
        }

        .visit-history-table th {
          background-color: #f4f4f4;
          font-weight: bold;
        }

        .visit-history-table tr:nth-child(even) {
          background-color: #f9f9f9;
        }

        .visit-history-table tr:hover {
          background-color: #eef2f7;
        }

        .status-matched {
          color: green;
          font-weight: bold;
        }

        .status-mismatch {
          color: red;
          font-weight: bold;
        }

        .delete-btn {
          padding: 6px 12px;
          background-color: #ff4d4f;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: bold;
        }

        .delete-btn:hover {
          background-color: #d9363e;
        }
      `}</style>
    </div>
  )
}
