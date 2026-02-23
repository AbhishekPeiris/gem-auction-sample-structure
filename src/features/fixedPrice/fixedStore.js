import { create } from "zustand";

export const useFixedStore = create((set) => ({
  products: [],
  product: null,

  page: 1,
  limit: 12,
  totalPages: 1,

  filterType: null, // "GEM" | "JEWELRY" | null
  loadingList: false,
  loadingDetail: false,

  setFilterType: (type) => set({ filterType: type, page: 1 }),
  setPage: (page) => set({ page }),

  setListLoading: (value) => set({ loadingList: value }),
  setDetailLoading: (value) => set({ loadingDetail: value }),

  setProducts: ({ items, page, totalPages }) =>
    set({
      products: items || [],
      page: page || 1,
      totalPages: totalPages || 1,
    }),

  setProduct: (product) => set({ product }),

  clearProduct: () => set({ product: null }),
}));
