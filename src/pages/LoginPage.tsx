import React, { useState } from 'react'
import { useAppDispatch } from './../store/hooks'
import { login } from '../store/slices/authSlice'
import { useNavigate, Link } from 'react-router-dom'
import styled from 'styled-components'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res: any = await dispatch(login({ email, password }))
      if (res.payload && res.payload.role === 'ADMIN') navigate('/admin')
      else if (res.payload && res.payload.role === 'MR') navigate('/mr')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <PageWrapper>
      <TopNav>
        <Brand to="/">BaseLine</Brand>
        <NavActions>
          <NavLink to="/signup">Create company</NavLink>
        </NavActions>
      </TopNav>

      <Card>
        <Title>Welcome back</Title>
        <SubTitle>Sign in to your account</SubTitle>

        <Form onSubmit={submit} noValidate>
          <Field>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@company.com"
            />
          </Field>

          <Field>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </Field>

          <Actions>
            <PrimaryButton type="submit">Sign in</PrimaryButton>
            <SecondaryLink to="/signup">Create company</SecondaryLink>
          </Actions>
        </Form>
      </Card>

      <Footer>© {new Date().getFullYear()} BaseLine — Built with care</Footer>
    </PageWrapper>
  )
}

/* Styled Components */
const PageWrapper = styled.div`
  min-height: 100vh;
  background: linear-gradient(180deg, #0f172a 0%, #071133 60%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 36px 16px;
  color: #e6eef8;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
`

const TopNav = styled.header`
  width: 100%;
  max-width: 980px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
`

const Brand = styled(Link)`
  color: #fff;
  font-weight: 700;
  font-size: 20px;
  text-decoration: none;
  letter-spacing: 0.3px;
  padding: 8px 12px;
  border-radius: 8px;
  background: linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  box-shadow: 0 6px 18px rgba(2,6,23,0.6);
`

const NavActions = styled.nav`
  display: flex;
  gap: 12px;
  align-items: center;
`

const NavLink = styled(Link)`
  color: #bcd4ff;
  text-decoration: none;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 160ms ease;
  &:hover { transform: translateY(-2px); color: #fff; background: rgba(255,255,255,0.03); }
`

const Card = styled.div`
  width: 100%;
  max-width: 480px;
  background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01));
  border: 1px solid rgba(255,255,255,0.04);
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 12px 40px rgba(3,8,23,0.7);
`

const Title = styled.h2`
  margin: 0;
  color: #fff;
  font-size: 24px;
  letter-spacing: -0.2px;
`

const SubTitle = styled.p`
  margin: 6px 0 20px 0;
  color: #bcd4ff;
  font-size: 14px;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
`

const Label = styled.label`
  font-size: 13px;
  margin-bottom: 6px;
  color: #cfe1ff;
  font-weight: 600;
`

const Input = styled.input`
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
  color: #eaf4ff;
  outline: none;
  transition: box-shadow 150ms ease, transform 150ms ease;
  font-size: 14px;

  &:focus {
    box-shadow: 0 8px 24px rgba(21,56,125,0.18), 0 1px 0 rgba(255,255,255,0.02) inset;
    transform: translateY(-1px);
    border-color: rgba(99, 102, 241, 0.9);
  }

  &::placeholder { color: rgba(230,240,255,0.35); }
`

const Actions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 12px;
`

const PrimaryButton = styled.button`
  cursor: pointer;
  border: none;
  padding: 10px 18px;
  font-weight: 700;
  color: #02102a;
  background: linear-gradient(90deg,#7c3aed 0%, #06b6d4 100%);
  border-radius: 12px;
  box-shadow: 0 8px 28px rgba(99,102,241,0.18);
  transition: transform 140ms ease, box-shadow 140ms ease, opacity 120ms ease;
  font-size: 15px;

  &:hover { transform: translateY(-3px); box-shadow: 0 18px 48px rgba(99,102,241,0.22); }
  &:active { transform: translateY(-1px); }
  &:focus { outline: 3px solid rgba(99,102,241,0.14); }
`

const SecondaryLink = styled(Link)`
  padding: 10px 14px;
  border-radius: 10px;
  text-decoration: none;
  color: #cfe1ff;
  background: transparent;
  font-weight: 700;
  border: 1px solid rgba(255,255,255,0.04);
  transition: all 140ms ease;
  font-size: 14px;

  &:hover { transform: translateY(-2px); background: rgba(255,255,255,0.02); color: #fff; }
`

const Footer = styled.footer`
  margin-top: 28px;
  color: rgba(255,255,255,0.45);
  font-size: 13px;
`
