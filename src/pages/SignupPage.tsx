import React, { useState } from 'react'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../store/hooks'
import { setAuth } from '../store/slices/authSlice'
import styled from 'styled-components'

export default function SignupPage() {
  const [companyName, setCompanyName] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<any>({})
  const [busy, setBusy] = useState(false)

  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const validate = () => {
    const e: any = {}

    if (!companyName.trim()) e.companyName = 'Company name is required'
    if (!name.trim()) e.name = 'Admin name is required'

    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
    if (!email || !emailRe.test(email)) e.email = 'Valid email is required'

    if (!mobile || !/^\d{7,15}$/.test(mobile)) {
      e.mobile = 'Valid mobile number is required (7–15 digits)'
    }

    if (!password) e.password = 'Password is required'
    if (password !== confirm) e.confirm = 'Passwords do not match'

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return

    setBusy(true)
    try {
      const res = await api.post('/auth/signup', {
        companyName,
        name,
        email,
        mobile,
        password
      })

      const { token, role, name: returnedName, companyId } = res.data

      dispatch(
        setAuth({
          token,
          role,
          companyId,
          name: returnedName
        })
      )

      navigate('/')
    } catch (err: any) {
      console.error(err)
      alert(err?.response?.data?.message || 'Registration failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="auth-card container">
      <Heading>Create Company</Heading>
      <Sub>Create Admin account for your company</Sub>

      <Form onSubmit={submit} noValidate>
        <Field>
          <Label>Company Name</Label>
          <Input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          {errors.companyName && <ErrorMsg>{errors.companyName}</ErrorMsg>}
        </Field>

        <Field>
          <Label>Admin Name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}
        </Field>

        <Field>
          <Label>Admin Email</Label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <ErrorMsg>{errors.email}</ErrorMsg>}
        </Field>

        <Field>
          <Label>Mobile</Label>
          <Input
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Digits only"
          />
          {errors.mobile && <ErrorMsg>{errors.mobile}</ErrorMsg>}
        </Field>

        <Field>
          <Label>Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <ErrorMsg>{errors.password}</ErrorMsg>}
        </Field>

        <Field>
          <Label>Confirm Password</Label>
          <Input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          {errors.confirm && <ErrorMsg>{errors.confirm}</ErrorMsg>}
        </Field>

        <Actions>
          <Primary type="submit" disabled={busy}>{busy ? 'Creating...' : 'Create Company'}</Primary>
        </Actions>
      </Form>
    </Card>
  )
}

/* Styled components */
const Card = styled.div.attrs({ className: 'auth-card container' })`
  background: var(--card);
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(15,23,42,0.06);
  max-width: 720px;
  margin: 28px auto;
`

const Heading = styled.h2`
  margin: 0 0 6px 0;
  font-size: 1.25rem;
  color: var(--primary);
`

const Sub = styled.p`
  margin: 0 0 18px 0;
  color: var(--muted);
`

const Form = styled.form`
  display:flex;
  flex-direction:column;
  gap:12px;
`

const Field = styled.div`
  display:flex;
  flex-direction:column;
`

const Label = styled.label`
  font-weight:600;
  margin-bottom:6px;
  color: #111827;
`

const Input = styled.input`
  padding:10px 12px;
  border-radius:8px;
  border:1px solid #e6eef8;
  background: #fff;
  font-size:14px;
  outline:none;
  transition: box-shadow 120ms ease, transform 120ms ease;
  &:focus{ box-shadow: 0 8px 24px rgba(17,24,39,0.06); transform: translateY(-1px); border-color: var(--primary); }
`

const ErrorMsg = styled.div.attrs({ className: 'error' })`
  color: var(--danger);
  font-size: 0.9rem;
  margin-top:6px;
`

const Actions = styled.div`
  display:flex;
  justify-content:flex-start;
  margin-top:8px;
`

const Primary = styled.button`
  background: var(--primary);
  color: #fff;
  padding:10px 14px;
  border-radius:8px;
  border:none;
  cursor:pointer;
  font-weight:700;
  transition: transform 140ms ease, box-shadow 140ms ease, opacity 120ms ease;
  &:hover{ transform: translateY(-2px); box-shadow: 0 10px 30px rgba(25,118,210,0.12); }
  &:disabled{ opacity:0.6; cursor:not-allowed; }
`

