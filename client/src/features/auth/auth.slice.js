export const createAuthSlice = (set) => ({
  user: null,
  isInitializing: true,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
  setInitializing: (value) => set({ isInitializing: value }),
})
