import { create } from "zustand";
import { persist } from "zustand/middleware";

// ===============================
// AUTH STORE
// ===============================
export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,

            login: (user, token) =>
                set({
                    user,
                    token,
                }),

            logout: () =>
                set({
                    user: null,
                    token: null,
                }),

            updateUser: (updatedUser) =>
                set((state) => ({
                    user: { ...state.user, ...updatedUser },
                })),
        }),
        {
            name: "auth-storage",
        }
    )
);                                                                                               

// ===============================
// LANGUAGE STORE
// ===============================
export const useLanguageStore = create((set) => ({
    language: "en",

    setLanguage: (lang) => set({ language: lang }),
}));

// ===============================
// AUCTION STORE (Live bidding)
// ===============================
export const useAuctionStore = create((set) => ({
    currentAuction: null,
    bids: [],

    setAuction: (auction) => set({ currentAuction: auction }),

    addBid: (bid) =>
        set((state) => ({
            bids: [bid, ...state.bids],
        })),

    clearAuction: () =>
        set({
            currentAuction: null,
            bids: [],
        }),
}));