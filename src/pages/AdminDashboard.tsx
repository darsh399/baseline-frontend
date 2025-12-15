import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const navigate = useNavigate()

  useEffect(() => {
    navigate('/admin/doctors')
  }, [navigate])

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Use the navigation to view Doctors or Employees.</p>
    </div>
  )
}
