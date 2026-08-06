import { create } from "zustand";

interface HomeState {
  serviceType: "at-home" | "at-salon" | null;
  setServiceType: (type: "at-home" | "at-salon") => void;
}

export const useHomeStore = create<HomeState>((set) => ({
  serviceType: null,
  setServiceType: (type) => set({ serviceType: type }),
}));
