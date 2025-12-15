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

  // --- Add doctor form state
  const [docName, setDocName] = React.useState('')
  const [hospital, setHospital] = React.useState('')
  const [cabin, setCabin] = React.useState('')
  const [lat, setLat] = React.useState('')
  const [lng, setLng] = React.useState('')
  const [radius, setRadius] = React.useState('50')
  const [docErr, setDocErr] = React.useState('')

  const createDoctor = async () => {
    setDocErr('')
    if (!docName.trim()) return setDocErr('Doctor name required')
    const la = parseFloat(lat)
    const lo = parseFloat(lng)
    const r = parseFloat(radius)
    if (Number.isNaN(la) || Number.isNaN(lo)) return setDocErr('Valid lat/lng required')
    try {
      await api.post('/doctors', { name: docName, hospital, cabin, location: { lat: la, lng: lo }, locationRadius: isNaN(r) ? 50 : r })
      dispatch(fetchDoctors() as any)
      setDocName('')
      setHospital('')
      setCabin('')
      setLat('')
      setLng('')
      setRadius('50')
      alert('Doctor added')
    } catch (err: any) {
      console.error(err)
      setDocErr(err?.response?.data?.message || 'Failed to add doctor')
    }
  }

  // --- Edit / Delete
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [toDeleteId, setToDeleteId] = React.useState<string | null>(null)

  const [editOpen, setEditOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)

  const askDelete = (id: string) => { setToDeleteId(id); setConfirmOpen(true) }
  const doDelete = async () => {
    if (!toDeleteId) return
    try {
      await api.delete(`/doctors/${toDeleteId}`)
      dispatch(fetchDoctors() as any)
      setConfirmOpen(false)
      setToDeleteId(null)
    } catch (err: any) { console.error(err); alert(err?.response?.data?.message || 'Delete failed') }
  }

  const startEdit = (doc: any) => { setEditing(doc); setEditOpen(true) }
  const submitEdit = async () => {
    if (!editing) return
    try {
      const payload: any = { name: editing.name, hospital: editing.hospital, cabin: editing.cabin }
      if (editing.location?.lat && editing.location?.lng) payload.location = { lat: Number(editing.location.lat), lng: Number(editing.location.lng) }
      await api.put(`/doctors/${editing._id}`, payload)
      dispatch(fetchDoctors() as any)
      setEditOpen(false)
      setEditing(null)
    } catch (err: any) { console.error(err); alert(err?.response?.data?.message || 'Update failed') }
  }

  const onMapPick = (pos: { lat: number; lng: number }) => {
    setLat(String(pos.lat))
    setLng(String(pos.lng))
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Doctors</h2>

      {/* stats */}
      <div className="mb-4">
        {/* lazy load AdminStats to avoid heavy bundle in other pages */}
        <React.Suspense fallback={<div>Loading stats...</div>}>
          {/* @ts-ignore */}
          <AdminStats />
        </React.Suspense>
      </div>

      <section className="mb-6">
        <h3 className="text-lg font-medium mb-2">Doctors List</h3>
        <div className="bg-white rounded-md shadow overflow-auto">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Hospital</th>
                <th className="px-4 py-2 text-left">Cabin</th>
                <th className="px-4 py-2 text-left">Latitude</th>
                <th className="px-4 py-2 text-left">Longitude</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors?.map((d: any) => (
                <tr key={d._id} className="border-t">
                  <td className="px-4 py-2">{d.name}</td>
                  <td className="px-4 py-2">{d.hospital}</td>
                  <td className="px-4 py-2">{d.cabin}</td>
                  <td className="px-4 py-2">{d.location?.lat ?? '-'}</td>
                  <td className="px-4 py-2">{d.location?.lng ?? '-'}</td>
                  <td className="px-4 py-2 text-center">
                    <button className="btn btn-small btn-edit" onClick={() => startEdit(d)}>Edit</button>
                    <button className="btn btn-small btn-danger" style={{ marginLeft: 8 }} onClick={() => askDelete(d._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Delete confirm modal */}
      <Modal open={confirmOpen} title="Confirm delete" onClose={() => setConfirmOpen(false)}>
        <p>Are you sure you want to delete this doctor?</p>
        <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button className="btn btn-outline" onClick={() => setConfirmOpen(false)}>Cancel</button>
          <button className="btn btn-danger" onClick={doDelete}>Delete</button>
        </div>
      </Modal>

      {/* Edit doctor modal */}
      <Modal open={editOpen} title="Edit doctor" onClose={() => setEditOpen(false)}>
        {editing && (
          <div>
            <label>Name</label>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            <label>Hospital</label>
            <input value={editing.hospital} onChange={(e) => setEditing({ ...editing, hospital: e.target.value })} />
            <label>Cabin</label>
            <input value={editing.cabin} onChange={(e) => setEditing({ ...editing, cabin: e.target.value })} />
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <input value={editing.location?.lat ?? ''} placeholder="Latitude" onChange={(e) => setEditing({ ...editing, location: { ...(editing.location || {}), lat: e.target.value } })} />
              <input value={editing.location?.lng ?? ''} placeholder="Longitude" onChange={(e) => setEditing({ ...editing, location: { ...(editing.location || {}), lng: e.target.value } })} />
            </div>
            <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setEditOpen(false)}>Cancel</button>
              <button className="btn btn-edit" onClick={submitEdit}>Save</button>
            </div>
          </div>
        )}
      </Modal>

      <section>
        <h3 className="text-lg font-medium mb-2">Add Doctor</h3>
        <div className="auth-card">
          <label>Name</label>
          <input value={docName} onChange={(e) => setDocName(e.target.value)} />

          <label>Hospital</label>
          <input value={hospital} onChange={(e) => setHospital(e.target.value)} />

          <label>Cabin</label>
          <input value={cabin} onChange={(e) => setCabin(e.target.value)} />

          <label>Latitude / Longitude</label>
          <div className="flex gap-2 mt-2">
            <input value={lat} readOnly placeholder="Latitude" />
            <input value={lng} readOnly placeholder="Longitude" />
          </div>

          <label>Accept Radius (meters)</label>
          <input value={radius} onChange={(e) => setRadius(e.target.value)} placeholder="50" />

          {docErr && <div className="error">{docErr}</div>}
          <div className="mt-3">
            <button className="btn-primary" onClick={createDoctor}>Add Doctor</button>
          </div>
          <div className="mt-3">
            <MapPicker center={lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : undefined} onChange={onMapPick} />
          </div>
        </div>
      </section>
    </div>
  )
}
