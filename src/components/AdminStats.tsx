import React, { useEffect } from 'react'
import styled from 'styled-components'
import { Doughnut, Bar } from 'react-chartjs-2'
import { Chart, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'
import api from '../api/axios'

Chart.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function AdminStats() {
  const [doctors, setDoctors] = React.useState<any[]>([])
  const [mrs, setMrs] = React.useState<any[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const d = await api.get('/doctors')
        const m = await api.get('/mrs')
        setDoctors(d.data || [])
        setMrs(m.data || [])
      } catch (err) {
        
      }
    }
    load()
  }, [])

  const doughnutData = {
    labels: ['Doctors', 'Employees'],
    datasets: [
      {
        data: [doctors.length, mrs.length],
        backgroundColor: ['#3b82f6', '#10b981']
      }
    ]
  }

  // simple bar: doctors per hospital
  const hospitals: Record<string, number> = {}
  doctors.forEach((d: any) => { const h = d.hospital || 'Unknown'; hospitals[h] = (hospitals[h] || 0) + 1 })
  const barData = {
    labels: Object.keys(hospitals),
    datasets: [{ label: 'Doctors per Hospital', data: Object.values(hospitals), backgroundColor: '#6366f1' }]
  }

  const chartOptions: any = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }
    }
  }

  return (
    <Grid>
      <Card>
        <CardTitle>Overview</CardTitle>
        <ChartWrapper>
          <Doughnut data={doughnutData} options={chartOptions} />
        </ChartWrapper>
      </Card>

      <Card>
        <CardTitle>Doctors by Hospital</CardTitle>
        <ChartWrapper>
          <Bar data={barData} options={chartOptions} />
        </ChartWrapper>
      </Card>
    </Grid>
  )
}

/* Styled components for a clean, responsive stats area */
const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-bottom: 24px;

  @media (min-width: 820px) {
    grid-template-columns: 1fr 1fr;
  }
`

const Card = styled.div`
  background: var(--card);
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(15,23,42,0.06);
  display: flex;
  flex-direction: column;
`

const CardTitle = styled.h4`
  margin: 0 0 10px 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: #111827;
`

const ChartWrapper = styled.div`
  width: 100%;
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
`
