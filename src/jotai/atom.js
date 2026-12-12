import { atom } from 'jotai'

export const syncAtom = atom([
  { id: 1, name: 'Muhammad', age: 20, status: true },
  { id: 2, name: 'Ali', age: 18, status: false }
])

export const dataAtom = atom([])
