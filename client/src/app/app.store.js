import { create } from 'zustand'
import { createAuthSlice } from '../features/auth/auth.slice.js'

export const useAppStore = create((set) => ({
  ...createAuthSlice(set),
}))
