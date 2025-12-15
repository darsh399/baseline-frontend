import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios'

export const fetchDoctors = createAsyncThunk('doctors/fetch', async () => {
  const res = await api.get('/doctors')
  return res.data
})

const doctorsSlice = createSlice({
  name: 'doctors',
  initialState: { items: [], status: 'idle' } as any,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchDoctors.pending, (state) => { state.status = 'loading' })
    builder.addCase(fetchDoctors.fulfilled, (state, action) => { state.status = 'idle'; state.items = action.payload })
    builder.addCase(fetchDoctors.rejected, (state) => { state.status = 'failed' })
  }
})

export default doctorsSlice.reducer
