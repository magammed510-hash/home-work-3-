import { configureStore } from '@reduxjs/toolkit'
import syncReducer from './syncSlice'
import asyncReducer from './asyncSlice'

export const store = configureStore({
  reducer: {
    sync: syncReducer,
    async: asyncReducer
  }
})
