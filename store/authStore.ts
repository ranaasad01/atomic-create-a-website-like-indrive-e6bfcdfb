"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, UserRole } from "@/types";

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  role: UserRole | null;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  register: (data: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User) => void;
}

const MOCK_USERS: Record<string, User> = {
  "passenger@demo.com": {
    id: "p1",
    name: "Alex Demo",
    email: "passenger@demo.com",
    phone: "+1 555-0001",
    role: "passenger",
    avatar: "https://aheadsimulations.com/cdn/shop/files/20250916_163114.jpg?v=1758071670&width=2048",
    rating: 4.7,
    totalTrips: 42,
    createdAt: "2023-06-01",
  },
  "driver@demo.com": {
    id: "d1",
    name: "James Carter",
    email: "driver@demo.com",
    phone: "+1 555-0101",
    role: "driver",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Jimmy_Carter_Official_Portrait2_%283x4_cropped%29.jpg/960px-Jimmy_Carter_Official_Portrait2_%283x4_cropped%29.jpg",
    rating: 4.9,
    totalTrips: 2847,
    createdAt: "2022-03-15",
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      role: null,
      isLoading: false,

      login: async (email, _password, role) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 800));
        const user = MOCK_USERS[email] || {
          id: Math.random().toString(36).slice(2),
          name: email.split("@")[0],
          email,
          phone: "",
          role,
          rating: 5.0,
          totalTrips: 0,
          createdAt: new Date().toISOString(),
        };
        set({ user, isAuthenticated: true, role: user.role, isLoading: false });
        return true;
      },

      register: async (data) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1000));
        const user: User = {
          id: Math.random().toString(36).slice(2),
          name: data.name || "New User",
          email: data.email || "",
          phone: data.phone || "",
          role: data.role || "passenger",
          rating: 5.0,
          totalTrips: 0,
          createdAt: new Date().toISOString(),
        };
        set({ user, isAuthenticated: true, role: user.role, isLoading: false });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, role: null });
      },

      setUser: (user) => {
        set({ user, isAuthenticated: true, role: user.role });
      },
    }),
    { name: "ridefair-auth" }
  )
);
