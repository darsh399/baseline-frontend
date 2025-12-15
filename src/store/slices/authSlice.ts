import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios'

export interface AuthState {
  token: string | null
  role: string | null
  companyId: string | null
  name?: string | null
  companyName?: string | null
  status: 'idle' | 'loading' | 'failed'
}

const initialState: AuthState = {
  token: localStorage.getItem('token'),
  role: localStorage.getItem('role'),
  companyId: localStorage.getItem('companyId'),
  name: localStorage.getItem('name'),
  companyName: localStorage.getItem('companyName'),
  status: 'idle'
}

export const login = createAsyncThunk('auth/login', async (payload: { email: string; password: string }) => {
  const res = await api.post('/auth/login', payload)
  return res.data
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null
      state.role = null
      state.companyId = null
      state.name = null
      state.companyName = null
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      localStorage.removeItem('companyId')
      localStorage.removeItem('name')
      localStorage.removeItem('companyName')
    }
    ,
    setAuth(state, action) {
      const { token, role, companyId, name } = action.payload
      state.token = token || null
      state.role = role || null
      state.companyId = companyId || null
      state.name = name || null
      if (token) localStorage.setItem('token', token)
      if (role) localStorage.setItem('role', role)
      if (companyId) localStorage.setItem('companyId', String(companyId))
      if (name) localStorage.setItem('name', name)
    }
  },
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => { state.status = 'loading' })
    builder.addCase(login.fulfilled, (state, action) => {
      state.status = 'idle'
      state.token = action.payload.token
      state.role = action.payload.role
      state.companyId = String(action.payload.companyId)
      state.name = action.payload.name
      state.companyName = action.payload.companyName || null
      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('role', action.payload.role)
      localStorage.setItem('companyId', String(action.payload.companyId))
      localStorage.setItem('companyName', action.payload.companyName || '')
      if (action.payload.name) localStorage.setItem('name', action.payload.name)
    })
    builder.addCase(login.rejected, (state) => { state.status = 'failed' })
  }
})

export const { logout, setAuth } = authSlice.actions
export default authSlice.reducer
