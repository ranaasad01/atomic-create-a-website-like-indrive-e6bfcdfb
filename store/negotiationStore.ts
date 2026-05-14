"use client";
import { create } from "zustand";
import type { RideStatus, Offer } from "@/types";
import { MOCK_OFFERS } from "@/lib/mockData";

interface NegotiationStore {
  step: number;
  pickup: string;
  destination: string;
  proposedFare: number;
  status: RideStatus;
  offers: Offer[];
  selectedOffer: Offer | null;
  counterAmount: number;
  isLoading: boolean;
  setStep: (step: number) => void;
  setPickup: (pickup: string) => void;
  setDestination: (destination: string) => void;
  setProposedFare: (fare: number) => void;
  setStatus: (status: RideStatus) => void;
  setSelectedOffer: (offer: Offer | null) => void;
  setCounterAmount: (amount: number) => void;
  submitRequest: () => Promise<void>;
  acceptOffer: (offerId: string) => void;
  declineOffer: (offerId: string) => void;
  counterOffer: (offerId: string, amount: number) => void;
  reset: () => void;
}

const initialState = {
  step: 1,
  pickup: "",
  destination: "",
  proposedFare: 15,
  status: "idle" as RideStatus,
  offers: [] as Offer[],
  selectedOffer: null as Offer | null,
  counterAmount: 15,
  isLoading: false,
};

export const useNegotiationStore = create<NegotiationStore>((set, get) => ({
  ...initialState,

  setStep: (step) => set({ step }),
  setPickup: (pickup) => set({ pickup }),
  setDestination: (destination) => set({ destination }),
  setProposedFare: (fare) => set({ proposedFare: fare, counterAmount: fare }),
  setStatus: (status) => set({ status }),
  setSelectedOffer: (offer) => set({ selectedOffer: offer }),
  setCounterAmount: (amount) => set({ counterAmount: amount }),

  submitRequest: async () => {
    set({ isLoading: true, status: "searching", step: 2 });
    await new Promise((r) => setTimeout(r, 2000));
    set({ status: "negotiating", isLoading: false });
    const offers = MOCK_OFFERS;
    for (let i = 0; i < offers.length; i++) {
      await new Promise((r) => setTimeout(r, 1000 + i * 800));
      const idx = i;
      set((state) => ({
        offers: [
          ...state.offers,
          { ...offers[idx], id: "offer-" + Date.now() + "-" + idx },
        ],
      }));
    }
  },

  acceptOffer: (offerId) => {
    const offers = get().offers;
    const offer = offers.find((o) => o.id === offerId);
    set({
      selectedOffer: offer || null,
      status: "confirmed",
      offers: offers.map((o) =>
        o.id === offerId
          ? { ...o, status: "accepted" as const }
          : { ...o, status: "declined" as const }
      ),
      step: 3,
    });
  },

  declineOffer: (offerId) => {
    set((state) => ({
      offers: state.offers.map((o) =>
        o.id === offerId ? { ...o, status: "declined" as const } : o
      ),
    }));
  },

  counterOffer: (offerId, amount) => {
    set((state) => ({
      offers: state.offers.map((o) =>
        o.id === offerId ? { ...o, status: "countered" as const, amount } : o
      ),
    }));
  },

  reset: () => set(initialState),
}));
