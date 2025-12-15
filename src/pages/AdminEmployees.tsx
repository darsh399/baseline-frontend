import React, { useEffect } from 'react'
import { useAppDispatch } from '../store/hooks'
import api from '../api/axios'
import Modal from '../components/Modal'

export default function AdminEmployees() {
  const dispatch = useAppDispatch()
  const [mrs, setMrs] = React.useState<any[]>([])

  useEffect(() => {
    const loadMrs = async () => {
      const res = await api.get('/mrs')
      setMrs(res.data)
    }
    loadMrs()
  }, [dispatch])

  // --- Add MR (employee)
  const [mrName, setMrName] = React.useState('')
  const [mrEmail, setMrEmail] = React.useState('')
  const [mrPassword, setMrPassword] = React.useState('')
  const [mrMsg, setMrMsg] = React.useState('')

  const createMR = async () => {
    setMrMsg('')
    if (!mrName.trim() || !mrEmail.trim() || !mrPassword) return setMrMsg('Name, email and password required')
    try {
      const res = await api.post('/mrs', { name: mrName, email: mrEmail, password: mrPassword })
      setMrs((cur) => [res.data.mr, ...cur])
      setMrName('')
      setMrEmail('')
      setMrPassword('')
      setMrMsg('MR created')
    } catch (err: any) {
      console.error(err)
      setMrMsg(err?.response?.data?.message || 'Failed to create MR')
    }
  }

  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [toDeleteId, setToDeleteId] = React.useState<string | null>(null)

  const askDelete = (id: string) => { setToDeleteId(id); setConfirmOpen(true) }
  const deleteMR = async (id?: string) => {
    const target = id || toDeleteId
    if (!target) return
    try {
      await api.delete(`/mrs/${target}`)
      setMrs((cur) => cur.filter((m) => m._id !== target))
      setConfirmOpen(false)
      setToDeleteId(null)
    } catch (err) {
      console.error(err)
      alert('Failed to delete MR')
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Employees (MRs)</h2>

      <section className="mb-6">
        <h3 className="text-lg font-medium mb-2">Add Employee (MR)</h3>
        <div className="auth-card">
          <label>Name</label>
          <input value={mrName} onChange={(e) => setMrName(e.target.value)} />
          <label>Email</label>
          <input value={mrEmail} onChange={(e) => setMrEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" value={mrPassword} onChange={(e) => setMrPassword(e.target.value)} />
          {mrMsg && <div className="error">{mrMsg}</div>}
          <div className="mt-2">
            <button className="btn-primary" onClick={createMR}>Add Employee</button>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-medium mb-2">MRs</h3>
        <div className="bg-white rounded-md shadow overflow-auto">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mrs?.map((m) => (
                <tr key={m._id} className="border-t">
                  <td className="px-4 py-2"><a href={`/mr/visits/${m._id}`} className="text-primary hover-underline">{m.name}</a></td>
                  <td className="px-4 py-2">{m.email}</td>
                  <td className="px-4 py-2 text-center"><button onClick={() => askDelete(m._id)} className="btn btn-small btn-danger">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Modal open={confirmOpen} title="Confirm delete" onClose={() => setConfirmOpen(false)}>
        <p>Are you sure you want to delete this employee?</p>
        <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button className="btn btn-outline" onClick={() => setConfirmOpen(false)}>Cancel</button>
          <button className="btn btn-danger" onClick={() => deleteMR()}>Delete</button>
        </div>
      </Modal>
    </div>
  )
}
