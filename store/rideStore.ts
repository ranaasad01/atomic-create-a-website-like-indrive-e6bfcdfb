"use client";
import { create } from "zustand";
import type { Ride, RideStatus, Offer } from "@/types";

interface RideStore {
  currentRide: Ride | null;
  rideHistory: Ride[];
  isSearching: boolean;
  setCurrentRide: (ride: Ride | null) => void;
  updateRideStatus: (status: RideStatus) => void;
  addOffer: (offer: Offer) => void;
  acceptOffer: (offerId: string) => void;
  declineOffer: (offerId: string) => void;
  cancelRide: () => void;
  addToHistory: (ride: Ride) => void;
}

export const useRideStore = create<RideStore>((set, get) => ({
  currentRide: null,
  rideHistory: [],
  isSearching: false,

  setCurrentRide: (ride) => set({ currentRide: ride }),

  updateRideStatus: (status) => {
    const { currentRide } = get();
    if (currentRide) {
      set({ currentRide: { ...currentRide, status } });
    }
  },

  addOffer: (offer) => {
    const { currentRide } = get();
    if (currentRide) {
      set({
        currentRide: {
          ...currentRide,
          offers: [...currentRide.offers, offer],
          status: "negotiating",
        },
      });
    }
  },

  acceptOffer: (offerId) => {
    const { currentRide } = get();
    if (currentRide) {
      const offer = currentRide.offers.find((o) => o.id === offerId);
      set({
        currentRide: {
          ...currentRide,
          status: "confirmed",
          driverId: offer?.driverId,
          driver: offer?.driver,
          finalFare: offer?.amount,
          offers: currentRide.offers.map((o) =>
            o.id === offerId ? { ...o, status: "accepted" } : { ...o, status: "declined" }
          ),
        },
      });
    }
  },

  declineOffer: (offerId) => {
    const { currentRide } = get();
    if (currentRide) {
      set({
        currentRide: {
          ...currentRide,
          offers: currentRide.offers.map((o) =>
            o.id === offerId ? { ...o, status: "declined" } : o
          ),
        },
      });
    }
  },

  cancelRide: () => {
    set({ currentRide: null, isSearching: false });
  },

  addToHistory: (ride) => {
    set((state) => ({ rideHistory: [ride, ...state.rideHistory] }));
  },
}));
