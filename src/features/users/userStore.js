import { create } from "zustand";

export const useUserStore = create((set) => ({
  profile: null,
  loading: false,

  setProfile: (data) => set({ profile: data }),
  setLoading: (value) => set({ loading: value }),
}));
