import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../api/axios'

export const checkIn = createAsyncThunk(
  'visits/checkIn',
  async (payload: any) => {
    const res = await api.post('/visits/check-in', payload)
    return res.data
  }
)

export const fetchVisitsForMr = createAsyncThunk(
  'visits/fetchForMr',
  async (mrId: string) => {
    const res = await api.get(`/visits/mr/${mrId}`)
    console.log(`Fetched visits for MR ${mrId}:`, res.data)
    return res.data
  }
)

export const deleteVisit = createAsyncThunk(
  'visits/delete',
  async (visitId: string) => {
    console.log(`Deleting visit with ID: ${visitId}`);
    await api.delete(`/visits/${visitId}`)
    return visitId
  }
)

const visitsSlice = createSlice({
  name: 'visits',
  initialState: {
    items: [] as any[]
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchVisitsForMr.fulfilled, (state, action) => {
      state.items = action.payload
    })

    builder.addCase(deleteVisit.fulfilled, (state, action) => {
      state.items = state.items.filter(
        (v: any) => v._id !== action.payload
      )
    })
  }
})

export default visitsSlice.reducer
