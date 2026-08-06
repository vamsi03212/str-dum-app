import { create } from "zustand";

type ToastType = "success" | "error" | "info";

interface ToastState {
  visible: boolean;
  message: string;
  type: ToastType;
  title: string;
  show: (params: { title: string; message: string; type?: ToastType }) => void;
  hide: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  visible: false,
  message: "",
  type: "info",
  title: "",
  show: ({ title, message, type = "info" }) => {
    set({ visible: true, title, message, type });
    // Auto hide after 3 seconds
    setTimeout(() => {
      set({ visible: false });
    }, 3000);
  },
  hide: () => set({ visible: false }),
}));
