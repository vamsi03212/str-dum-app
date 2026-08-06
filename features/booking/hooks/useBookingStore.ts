import { create } from "zustand";

interface BookingState {
  selectedService: string;
  selectedDate: string;
  selectedTime: string;
  setSelectedService: (id: string) => void;
  setSelectedDate: (id: string) => void;
  setSelectedTime: (time: string) => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedService: "1",
  selectedDate: "1",
  selectedTime: "18:00",
  setSelectedService: (id) => set({ selectedService: id }),
  setSelectedDate: (id) => set({ selectedDate: id }),
  setSelectedTime: (time) => set({ selectedTime: time }),
}));
