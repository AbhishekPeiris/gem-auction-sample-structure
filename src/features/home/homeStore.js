import { create } from "zustand";

export const useHomeStore = create((set) => ({
  activeTab: "GEMSTONES",

  gems: [],
  jewelry: [],
  storeItems: [],

  loading: false,

  setActiveTab: (tab) => set({ activeTab: tab }),

  setLoading: (value) => set({ loading: value }),

  setGems: (data) => set({ gems: data }),
  setJewelry: (data) => set({ jewelry: data }),
  setStoreItems: (data) => set({ storeItems: data }),
}));
