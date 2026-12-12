import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const API_URL = 'https://to-dos-api.softclub.tj/api/users'

export const getUsers = createAsyncThunk('async/getUsers', async () => {
  let res = await fetch(API_URL)
  let json = await res.json()
  return json.data || []
})

export const addUserAsync = createAsyncThunk('async/addUser', async (user, { dispatch }) => {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  })
  dispatch(getUsers())
})

export const deleteUserAsync = createAsyncThunk('async/deleteUser', async (id, { dispatch }) => {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })
  dispatch(getUsers())
})

export const editUserAsync = createAsyncThunk('async/editUser', async (user, { dispatch }) => {
  await fetch(`${API_URL}/${user.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: user.name,
      age: user.age,
      status: user.status
    })
  })
  dispatch(getUsers())
})

const asyncSlice = createSlice({
  name: 'async',
  initialState: {
    data: [],
    loading: false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.loading = true
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(getUsers.rejected, (state) => {
        state.loading = false
      })
  }
})

export default asyncSlice.reducer
