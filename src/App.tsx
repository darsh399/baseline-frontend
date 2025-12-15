import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import AdminDashboard from './pages/AdminDashboard'
import AdminDoctors from './pages/AdminDoctors'
import AdminEmployees from './pages/AdminEmployees'
import MRDashboard from './pages/MRDashboard'
import VisitHistory from './pages/VisitHistory'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App(): JSX.Element {
  return (
    <div className="app">
      <Header />
      <main className="site-main container">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/doctors" element={<AdminDoctors />} />
          <Route path="/admin/employees" element={<AdminEmployees />} />
          <Route path="/mr" element={<MRDashboard />} />
          <Route path="/mr/visits/:mrId" element={<VisitHistory />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
