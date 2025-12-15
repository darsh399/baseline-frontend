import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { logout } from '../store/slices/authSlice'
import styled from 'styled-components'

const SiteHeader = styled.header.attrs({ className: 'site-header' })`
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(90deg, rgba(255,255,255,0.98), #f8fafc);
  border-bottom: 1px solid rgba(14, 38, 70, 0.06);
  backdrop-filter: blur(6px);
`

const Container = styled.div.attrs({ className: 'container header-inner' })`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  max-width: 1100px;
  margin: 0 auto;

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
`

const Brand = styled.div.attrs({ className: 'brand' })`
  display: flex;
  align-items: center;
  gap: 12px;
`

const LogoImg = styled.img.attrs({ className: 'logo' })`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  object-fit: cover;
  box-shadow: 0 6px 18px rgba(15,23,42,0.06);
`

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1;
`

const BrandTitle = styled.h1.attrs({ className: 'brand-title' })`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--primary, #1976d2);
`

const BrandSub = styled.div.attrs({ className: 'brand-sub' })`
  font-size: 0.8rem;
  color: #6b7280;
`

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`

const NavLink = styled(Link)`
  color: #0f172a;
  text-decoration: none;
  font-weight: 600;
  padding: 8px 10px;
  border-radius: 10px;
  transition: transform 140ms ease, background 140ms ease, color 140ms ease;
  &:hover { transform: translateY(-2px); background: rgba(99,102,241,0.06); color: #064e3b; }
`

const ActionButton = styled.button`
  margin-left: 8px;
  background: transparent;
  border: 1px solid transparent;
  color: #374151;
  padding: 8px 10px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 140ms ease, transform 140ms ease, box-shadow 140ms ease;
  &:hover { background: rgba(2,6,23,0.04); transform: translateY(-2px); }
  &:active { transform: translateY(0); }
  &:focus { outline: 3px solid rgba(59,130,246,0.12); }
`

export default function Header() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const auth = useAppSelector((s: any) => s.auth)
  const companyName = auth?.companyId ? (localStorage.getItem('companyName') || '') : (localStorage.getItem('companyName') || '')

  const doLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <SiteHeader>
      <Container>
        <Brand>
          <LogoImg src="/src/assets/logo.svg" alt="Baseline logo" />
          <BrandText>
            <BrandTitle>{companyName || 'Baseline'}</BrandTitle>
            <BrandSub>MR Tracking System</BrandSub>
          </BrandText>
        </Brand>

        <Nav>
          {!auth?.token ? (
            <>
              <NavLink to="/" className="text-primary hover-underline">Login</NavLink>
              <NavLink to="/signup" className="text-primary hover-underline">Sign up</NavLink>
            </>
          ) : (
            <>
              {auth.role === 'ADMIN' && (
                <>
                  <NavLink to="/admin/doctors" className="text-gray-700 hover-text-primary">Doctors</NavLink>
                  <NavLink to="/admin/employees" className="text-gray-700 hover-text-primary">Employees</NavLink>
                </>
              )}
              {auth.role === 'MR' && (
                <NavLink to="/mr" className="text-gray-700 hover-text-primary">My Dashboard</NavLink>
              )}
              <ActionButton onClick={doLogout} aria-label="Logout" className="ml-2 bg-transparent text-sm text-gray-700 hover-text-primary">Logout</ActionButton>
            </>
          )}
        </Nav>
      </Container>
    </SiteHeader>
  )
}
