import { useState, useEffect } from 'react';
import { format, isSameDay } from 'date-fns';
// import { API } from '@/core/url';
import { useToastStore } from '@/common/hooks/useToastStore';

interface UseRescheduleProps {
  booking: any;
  onSuccess: () => void;
}

export type TimeSlotType = 'MORNING' | 'AFTERNOON' | 'EVENING' | 'FLEXIBLE';

// Dummy: all 7 days open 09:00–20:00 so every slot is selectable
const DUMMY_AVAILABILITY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
  (day) => ({ dayOfWeek: day, startTime: '09:00', endTime: '20:00', isOpen: true })
);

export const useReschedule = ({ booking, onSuccess }: UseRescheduleProps) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState<TimeSlotType | null>('MORNING');
  const { show: showToast } = useToastStore();

  // Derive services directly from booking items (no API)
  const currentServices = (booking?.items || []).map((item: any) => ({
    name: item.name,
    price: item.price || 0,
    offerPrice: null,
  }));

  // Availability is always the dummy (all open)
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

  const handleReschedule = async () => {
    if (!selectedSlot) {
      showToast({ title: 'Select time', message: 'Please select a time slot', type: 'error' });
      return;
    }
    // Dummy: just show success and navigate back
    showToast({ title: 'Success', message: 'Reschedule request sent!', type: 'success' });
    onSuccess();

    // API call commented out:
    // let startTime = '09:00';
    // if (selectedSlot === 'AFTERNOON') startTime = '12:00';
    // if (selectedSlot === 'EVENING') startTime = '17:00';
    // if (selectedSlot === 'FLEXIBLE') startTime = getDayAvailability(selectedDate)?.startTime || '10:00';
    // const response = await API.post(`/bookings/${booking.id}/reschedule`, {
    //   newDate: format(selectedDate, 'yyyy-MM-dd'),
    //   newTime: startTime,
    //   reason: 'Customer requested reschedule via app',
    // });
    // if (response.data?.success) { showToast(...); onSuccess(); }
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
    handleReschedule,
    getDayAvailability,
    totalPrice,
    originalTotal,
    hasOffer,
    currentServices,
  };
};
