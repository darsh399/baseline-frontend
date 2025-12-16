import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import MapPicker from '../components/MapPicker'
import AdminStats from '../components/AdminStats'
import Modal from '../components/Modal'
import { fetchDoctors } from '../store/slices/doctorsSlice'
import api from '../api/axios'

export default function AdminDoctors() {
  const dispatch = useAppDispatch()
  const doctors = useAppSelector((s: any) => s.doctors.items)

  useEffect(() => {
    dispatch(fetchDoctors() as any)
  }, [dispatch])

  // Add doctor form state
  const [docName, setDocName] = React.useState('')
  const [hospital, setHospital] = React.useState('')
  const [cabin, setCabin] = React.useState('')
  const [lat, setLat] = React.useState('')
  const [lng, setLng] = React.useState('')
  const [radius, setRadius] = React.useState('50')
  const [docErr, setDocErr] = React.useState('')
  const [showAddDoctor, setShowAddDoctor] = React.useState(false)

  const createDoctor = async () => {
    setDocErr('')
    if (!docName.trim()) return setDocErr('Doctor name required')

    const la = parseFloat(lat)
    const lo = parseFloat(lng)
    const r = parseFloat(radius)

    if (Number.isNaN(la) || Number.isNaN(lo)) {
      return setDocErr('Valid latitude & longitude required')
    }

    try {
      await api.post('/doctors', {
        name: docName,
        hospital,
        cabin,
        location: { lat: la, lng: lo },
        locationRadius: isNaN(r) ? 50 : r
      })

      dispatch(fetchDoctors() as any)

      setDocName('')
      setHospital('')
      setCabin('')
      setLat('')
      setLng('')
      setRadius('50')
      setShowAddDoctor(false)

      alert('Doctor added successfully')
    } catch (err: any) {
      setDocErr(err?.response?.data?.message || 'Failed to add doctor')
    }
  }

  // Delete / Edit
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [toDeleteId, setToDeleteId] = React.useState<string | null>(null)

  const [editOpen, setEditOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)

  const askDelete = (id: string) => {
    setToDeleteId(id)
    setConfirmOpen(true)
  }

  const doDelete = async () => {
    if (!toDeleteId) return
    await api.delete(`/doctors/${toDeleteId}`)
    dispatch(fetchDoctors() as any)
    setConfirmOpen(false)
    setToDeleteId(null)
  }

  const startEdit = (doc: any) => {
    setEditing(doc)
    setEditOpen(true)
  }

  const submitEdit = async () => {
    if (!editing) return
    await api.put(`/doctors/${editing._id}`, editing)
    dispatch(fetchDoctors() as any)
    setEditOpen(false)
    setEditing(null)
  }

  const onMapPick = (pos: { lat: number; lng: number }) => {
    setLat(String(pos.lat))
    setLng(String(pos.lng))
  }

  return (
    <div className="container">
      <h2 className="page-title">Doctors</h2>

      <React.Suspense fallback={<div>Loading stats...</div>}>
        {/* @ts-ignore */}
        <AdminStats />
      </React.Suspense>

      {/* Doctors List */}
      <div className="bg-white rounded-md shadow overflow-auto mb-6">
        <table className="modern-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Hospital</th>
              <th>Cabin</th>
              <th>Latitude</th>
              <th>Longitude</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors?.map((d: any) => (
              <tr key={d._id}>
                <td className="font-semibold">{d.name}</td>
                <td>{d.hospital}</td>
                <td>{d.cabin}</td>
                <td>{d.location?.lat ?? '-'}</td>
                <td>{d.location?.lng ?? '-'}</td>
                <td className="text-center">
                  <button className="btn btn-small btn-edit" onClick={() => startEdit(d)}>
                    Edit
                  </button>
                  <button
                    className="btn btn-small btn-danger ml-2"
                    onClick={() => askDelete(d._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       {/* Add Doctor Button */}
      <div className="mb-4">
        <button
          className="btn btn-primary"
          onClick={() => setShowAddDoctor(!showAddDoctor)}
        >
          {showAddDoctor ? 'Close Add Doctor' : 'Add Doctor'}
        </button>
      </div>

      {/* Add Doctor Form */}
      {showAddDoctor && (
        <section className="add-doctor-section">
          <div className="auth-card add-doctor-card">
            <label>Name</label>
            <input value={docName} onChange={(e) => setDocName(e.target.value)} />

            <label>Hospital</label>
            <input value={hospital} onChange={(e) => setHospital(e.target.value)} />

            <label>Cabin</label>
            <input value={cabin} onChange={(e) => setCabin(e.target.value)} />

            <label>Latitude / Longitude</label>
            <div className="flex gap-2">
              <input value={lat} readOnly placeholder="Latitude" />
              <input value={lng} readOnly placeholder="Longitude" />
            </div>

            <label>Accept Radius (meters)</label>
            <input value={radius} onChange={(e) => setRadius(e.target.value)} />

            {docErr && <div className="error">{docErr}</div>}

            <div className="mt-3 flex gap-2">
              <button className="btn btn-primary" onClick={createDoctor}>
                Save Doctor
              </button>
              <button className="btn btn-outline" onClick={() => setShowAddDoctor(false)}>
                Cancel
              </button>
            </div>

            <div className="mt-3 map-wrapper">
              <MapPicker
                center={
                  lat && lng
                    ? { lat: parseFloat(lat), lng: parseFloat(lng) }
                    : undefined
                }
                onChange={onMapPick}
              />
            </div>
          </div>
        </section>
      )}

      {/* Delete Modal */}
      <Modal open={confirmOpen} title="Confirm delete" onClose={() => setConfirmOpen(false)}>
        <p>Are you sure?</p>
        <div className="flex gap-2 mt-3 justify-end">
          <button className="btn btn-outline" onClick={() => setConfirmOpen(false)}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={doDelete}>
            Delete
          </button>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={editOpen} title="Edit Doctor" onClose={() => setEditOpen(false)}>
        {editing && (
          <>
            <label>Name</label>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            <label>Hospital</label>
            <input value={editing.hospital} onChange={(e) => setEditing({ ...editing, hospital: e.target.value })} />
            <label>Cabin</label>
            <input value={editing.cabin} onChange={(e) => setEditing({ ...editing, cabin: e.target.value })} />
            <div className="mt-3 flex gap-2 justify-end">
              <button className="btn btn-outline" onClick={() => setEditOpen(false)}>Cancel</button>
              <button className="btn btn-edit" onClick={submitEdit}>Save</button>
            </div>
          </>
        )}
      </Modal>
    </div>
  )
}
