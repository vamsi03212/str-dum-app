import { create } from 'zustand';
import { Professional } from '../types/explore';

interface ExploreWizardState {
  locationType: 'salon' | 'home' | 'any';
  forWho: 'me' | 'kids' | 'someone';
  serviceType: string | null;
  location: string;
  points: number;
  selectedDate: string;
  selectedTimes: string[];
  address: string;
  specialRequests: string;
  shops: Professional[];
  isLoadingShops: boolean;
  selectedShop: Professional | null;
  selectedServiceIds: string[];
  latitude: number | null;
  longitude: number | null;
  
  setLocationType: (location: 'salon' | 'home' | 'any') => void;
  setForWho: (user: 'me' | 'kids' | 'someone') => void;
  setServiceType: (type: string | null) => void;
  setLocation: (location: string) => void;
  setSelectedDate: (date: string) => void;
  toggleSelectedTime: (time: string) => void;
  setAddress: (address: string) => void;
  setSpecialRequests: (requests: string) => void;
  setShops: (shops: Professional[]) => void;
  setIsLoadingShops: (loading: boolean) => void;
  setSelectedShop: (shop: Professional | null) => void;
  setSelectedServiceIds: (ids: string[]) => void;
  setCoordinates: (lat: number, lng: number) => void;
  isBookingConfirmationOpen: boolean;
  setIsBookingConfirmationOpen: (open: boolean) => void;
}

const getTodayFormatted = () => {
  const d = new Date();
  return `${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'short' })}`;
};

const getInitialSelectedTimes = () => {
  const now = new Date();
  const currentHour = now.getHours();
  if (currentHour < 12) {
    return ['morning'];
  } else if (currentHour < 17) {
    return ['afternoon'];
  } else if (currentHour < 20) {
    return ['evening'];
  } else {
    return ['flexible'];
  }
};

export const useExploreWizardStore = create<ExploreWizardState>((set) => ({
  locationType: 'salon',
  forWho: 'me',
  serviceType: 'hair',
  location: 'Lausanne, Switzerland',
  points: 1250,
  selectedDate: getTodayFormatted(),
  selectedTimes: getInitialSelectedTimes(),
  address: '',
  specialRequests: '',
  shops: [],
  isLoadingShops: false,
  selectedShop: null,
  selectedServiceIds: [],
  latitude: null,
  longitude: null,

  setLocationType: (locationType) => set({ locationType }),
  setForWho: (forWho) => set({ forWho }),
  setServiceType: (serviceType) => set({ serviceType }),
  setLocation: (location) => set({ location }),
  setSelectedDate: (selectedDate) => set((state) => {
    const now = new Date();
    const todayFormatted = `${now.getDate()} ${now.toLocaleDateString('en-GB', { month: 'short' })}`;
    
    let newTimes = state.selectedTimes;
    if (selectedDate === todayFormatted) {
      const currentHour = now.getHours();
      newTimes = state.selectedTimes.filter((timeId) => {
        if (timeId === 'morning') return currentHour < 12;
        if (timeId === 'afternoon') return currentHour < 17;
        if (timeId === 'evening') return currentHour < 20;
        return true; // 'flexible' is always enabled
      });
      
      if (newTimes.length === 0) {
        if (currentHour < 12) {
          newTimes = ['morning'];
        } else if (currentHour < 17) {
          newTimes = ['afternoon'];
        } else if (currentHour < 20) {
          newTimes = ['evening'];
        } else {
          newTimes = ['flexible'];
        }
      }
    }
    
    return { selectedDate, selectedTimes: newTimes };
  }),
  toggleSelectedTime: (time) => set((state) => {
    const now = new Date();
    const todayFormatted = `${now.getDate()} ${now.toLocaleDateString('en-GB', { month: 'short' })}`;
    if (state.selectedDate === todayFormatted) {
      const currentHour = now.getHours();
      if (time === 'morning' && currentHour >= 12) return state;
      if (time === 'afternoon' && currentHour >= 17) return state;
      if (time === 'evening' && currentHour >= 20) return state;
    }

    const times = state.selectedTimes;
    if (times.includes(time)) {
      if (times.length <= 1) return state;
      return { selectedTimes: times.filter((t) => t !== time) };
    }
    if (times.length >= 2) {
      return { selectedTimes: [times[1], time] }; // Keep max 2, replace oldest
    }
    return { selectedTimes: [...times, time] };
  }),
  setAddress: (address) => set({ address }),
  setSpecialRequests: (specialRequests) => set({ specialRequests }),
  setShops: (shops) => set({ shops }),
  setIsLoadingShops: (isLoadingShops) => set({ isLoadingShops }),
  setSelectedShop: (selectedShop) => set({ selectedShop, selectedServiceIds: [] }),
  setSelectedServiceIds: (selectedServiceIds) => set({ selectedServiceIds }),
  setCoordinates: (latitude, longitude) => set({ latitude, longitude }),
  isBookingConfirmationOpen: false,
  setIsBookingConfirmationOpen: (isBookingConfirmationOpen) => set({ isBookingConfirmationOpen }),
}));
