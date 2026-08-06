import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  selectedServiceType: string | null;
  returnPath: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  setSelectedServiceType: (type: string | null) => void;
  setReturnPath: (path: string | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      selectedServiceType: null,
      returnPath: null,
      setAuth: (user, token) => set({ user, token, isAuthenticated: true }),
      logout: () =>
        set({ user: null, token: null, isAuthenticated: false, selectedServiceType: null, returnPath: null }),
      setSelectedServiceType: (type) => set({ selectedServiceType: type }),
      setReturnPath: (path) => set({ returnPath: path }),
    }),
    {
      name: "stryk-auth",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
