import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios'

export const checkIn = createAsyncThunk('visits/checkIn', async (payload: { doctorId: string; visitLocation: { lat: number; lng: number } }) => {
  const res = await api.post('/visits/check-in', payload)
  return res.data
})

export const fetchVisitsForMr = createAsyncThunk('visits/fetchForMr', async (mrId: string) => {
  const res = await api.get(`/visits/mr/${mrId}`)
  return res.data
})

const visitsSlice = createSlice({
  name: 'visits',
  initialState: { items: [], status: 'idle' } as any,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(checkIn.pending, (state) => { state.status = 'loading' })
    builder.addCase(checkIn.fulfilled, (state, action) => { state.status = 'idle'; state.last = action.payload })
    builder.addCase(checkIn.rejected, (state) => { state.status = 'failed' })
    builder.addCase(fetchVisitsForMr.fulfilled, (state, action) => { state.items = action.payload })
  }
})

export default visitsSlice.reducer
