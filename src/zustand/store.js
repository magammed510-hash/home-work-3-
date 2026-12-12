import { create } from 'zustand'

const API_URL = 'https://to-dos-api.softclub.tj/api/users'

export const useSyncStore = create((set) => ({
  data: [
    { id: 1, name: 'Muhammad', age: 20, status: true },
    { id: 2, name: 'Ali', age: 18, status: false }
  ],
  addUser: (user) => set((state) => ({
    data: [...state.data, { id: Date.now(), ...user }]
  })),
  deleteUser: (id) => set((state) => ({
    data: state.data.filter((e) => e.id !== id)
  })),
  editUser: (user) => set((state) => ({
    data: state.data.map((e) => e.id === user.id ? user : e)
  }))
}))

export const useAsyncStore = create((set, get) => ({
  data: [],
  loading: false,
  getUsers: async () => {
    set({ loading: true })
    let res = await fetch(API_URL)
    let json = await res.json()
    set({ data: json.data || [], loading: false })
  },
  addUser: async (user) => {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    })
    get().getUsers()
  },
  deleteUser: async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
    get().getUsers()
  },
  editUser: async (user) => {
    await fetch(`${API_URL}/${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: user.name,
        age: user.age,
        status: user.status
      })
    })
    get().getUsers()
  }
}))
