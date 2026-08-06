import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DUMMY_BOOKINGS } from '../data/dummyBookings';

interface BookingStore {
  bookings: any[];
  addBooking: (booking: any) => void;
  updateBooking: (id: string, changes: Partial<any>) => void;
  removeBooking: (id: string) => void;
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set, get) => ({
      bookings: DUMMY_BOOKINGS,
      addBooking: (booking) =>
        set({ bookings: [booking, ...get().bookings] }),
      updateBooking: (id, changes) =>
        set({ bookings: get().bookings.map((b) => (b.id === id ? { ...b, ...changes } : b)) }),
      removeBooking: (id) =>
        set({ bookings: get().bookings.filter((b) => b.id !== id) }),
    }),
    {
      name: 'stryk-bookings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
