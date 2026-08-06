import { useState } from 'react';
import { format } from 'date-fns';
// import { API } from '@/core/url';
import { useToastStore } from '@/common/hooks/useToastStore';

interface UseRebookProps {
  booking: any;
  onSuccess: () => void;
}

export type TimeSlotType = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'FLEXIBLE';

// Dummy: all 7 days open 09:00–20:00 so every slot is selectable
const DUMMY_AVAILABILITY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
  (day) => ({ dayOfWeek: day, startTime: '09:00', endTime: '20:00', isOpen: true })
);

export const useRebook = ({ booking, onSuccess }: UseRebookProps) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState<TimeSlotType | null>('MORNING');
  const { show: showToast } = useToastStore();

  // Derive services directly from booking items (no API)
  const currentServices = (booking?.items || []).map((item: any) => ({
    name: item.name,
    price: item.price || 0,
    offerPrice: null,
  }));

  const availability = DUMMY_AVAILABILITY;

  const getDayAvailability = (date: Date) => {
    const dayOfWeek = format(date, 'eeee');
    return availability.find((a) => a.dayOfWeek === dayOfWeek);
  };

  const getSlotStatus = (_date: Date) => ({
    morning: true,
    afternoon: true,
    evening: true,
    flexible: true,
  });

  const totalPrice = currentServices.reduce((acc: number, s: any) => acc + (s.price || 0), 0);
  const originalTotal = totalPrice;
  const hasOffer = false;

  const handleConfirm = async (_paymentMethod: string = 'CASH') => {
    if (!selectedSlot) {
      showToast({ title: 'Select time', message: 'Please select a time slot', type: 'error' });
      return null;
    }
    // Dummy: show success and go back (no Stripe, no API)
    showToast({ title: 'Booked!', message: 'Rebooking confirmed!', type: 'success' });
    onSuccess();
    return 'dummy-new-booking-id';

    // API call commented out:
    // let startTime = '09:00';
    // if (selectedSlot === 'AFTERNOON') startTime = '12:00';
    // if (selectedSlot === 'EVENING') startTime = '17:00';
    // if (selectedSlot === 'FLEXIBLE') startTime = getDayAvailability(selectedDate)?.startTime || '10:00';
    // const response = await API.post('/bookings', {
    //   shopId: booking.shopId,
    //   serviceIds: currentServices.map((s: any) => s.id),
    //   appointmentDate: format(selectedDate, 'yyyy-MM-dd'),
    //   startTime, totalPrice, paymentMethod,
    // });
    // if (response.data?.success) { showToast(...); onSuccess(); return response.data.data.id; }
    // return null;
  };

  return {
    selectedDate,
    setSelectedDate,
    selectedSlot,
    setSelectedSlot,
    isLoading: false,
    isSubmitting: false,
    isError: false,
    slotStatus: getSlotStatus(selectedDate),
    handleConfirm,
    getDayAvailability,
    totalPrice,
    originalTotal,
    hasOffer,
    currentServices,
  };
};
