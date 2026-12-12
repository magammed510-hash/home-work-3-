import { createSlice } from '@reduxjs/toolkit'

const syncSlice = createSlice({
  name: 'sync',
  initialState: {
    data: [
      { id: 1, name: 'Muhammad', age: 20, status: true },
      { id: 2, name: 'Ali', age: 18, status: false }
    ]
  },
  reducers: {
    addUser: (state, action) => {
      state.data.push({ id: Date.now(), ...action.payload })
    },
    deleteUser: (state, action) => {
      state.data = state.data.filter((e) => e.id !== action.payload)
    },
    editUser: (state, action) => {
      state.data = state.data.map((e) => e.id === action.payload.id ? action.payload : e)
    }
  }
})

export const { addUser, deleteUser, editUser } = syncSlice.actions
export default syncSlice.reducer
