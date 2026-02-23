import { create } from "zustand";

export const useAuctionStore = create((set) => ({
  // list
  auctions: [],
  page: 1,
  limit: 12,
  totalPages: 1,
  loadingList: false,

  // filters
  filterType: null, // "NORMAL" | "STREAM" | null
  filterStatus: null, // "LIVE" | "UPCOMING" | "ENDED" | null

  // detail
  auction: null,
  loadingDetail: false,

  // live bidding
  bids: [], // newest first

  setFilters: (payload) =>
    set((state) => ({
      ...state,
      ...payload,
      page: 1,
    })),

  setPage: (page) => set({ page }),

  setListLoading: (v) => set({ loadingList: v }),
  setDetailLoading: (v) => set({ loadingDetail: v }),

  setAuctions: ({ items, page, totalPages }) =>
    set({
      auctions: items || [],
      page: page || 1,
      totalPages: totalPages || 1,
    }),

  setAuction: (auction) =>
    set({
      auction,
      bids: (auction?.bids || []).slice().reverse(), // make newest first if backend sends oldest first
    }),

  clearAuction: () => set({ auction: null, bids: [] }),

  // for websocket push
  addBid: (bid) =>
    set((state) => ({
      bids: [bid, ...state.bids],
      auction: state.auction
        ? {
            ...state.auction,
            current_bid: Math.max(
              Number(state.auction.current_bid || 0),
              Number(bid?.amount || 0),
            ),
          }
        : state.auction,
    })),
}));
