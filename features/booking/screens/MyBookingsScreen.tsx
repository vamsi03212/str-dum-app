import React, { useState } from 'react';
import { View, FlatList, RefreshControl, StatusBar } from 'react-native';
// import { Calendar as CalendarIcon } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { useToastStore } from '@/common/hooks/useToastStore';
// import { UserCalendarModal } from '@/features/explore-wizard/components/UserCalendarModal';
import ScreenHeader from '@/common/components/ScreenHeader';
import SearchInput from '@/common/components/SearchInput';
import EmptyState from '@/common/components/EmptyState';
import { CancelBookingBottomSheet } from '../components/CancelBookingBottomSheet';
import { RatingBottomSheet } from '../components/RatingBottomSheet';
import { RescheduleBottomSheet } from '../components/RescheduleBottomSheet';
import { RebookBottomSheet } from '../components/RebookBottomSheet';
import { BookingCard } from '../components/BookingCard';
import { useBookingStore } from '../store/useBookingStore';

const SLOT_TIMES: Record<string, string> = {
  MORNING:   '09:30 AM',
  AFTERNOON: '12:00 PM',
  EVENING:   '05:00 PM',
  FLEXIBLE:  '10:00 AM',
};

export const MyBookingsScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const highlightId = params.highlightId as string;

  const { bookings, addBooking, updateBooking } = useBookingStore();
  // const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [cancelModal, setCancelModal]       = useState<{ open: boolean; id: string | null }>({ open: false, id: null });
  const [ratingModal, setRatingModal]       = useState<{ open: boolean; booking: any | null }>({ open: false, booking: null });
  const [rescheduleModal, setRescheduleModal] = useState<{ open: boolean; booking: any | null }>({ open: false, booking: null });
  const [rebookModal, setRebookModal]         = useState<{ open: boolean; booking: any | null }>({ open: false, booking: null });
  const [searchQuery, setSearchQuery] = useState('');

  const { show: showToast } = useToastStore();

  // ── Client-side search ────────────────────────────────────────────────────
  const filteredBookings = searchQuery.trim()
    ? bookings.filter((b) => {
        const q = searchQuery.toLowerCase();
        return (
          b.shop?.name?.toLowerCase().includes(q) ||
          b.items?.some((i: any) => i.name?.toLowerCase().includes(q)) ||
          b.status?.toLowerCase().includes(q)
        );
      })
    : bookings;

  // ── Cancel ────────────────────────────────────────────────────────────────
  const handleCancel = () => {
    if (!cancelModal.id) return;
    const b = bookings.find((x) => x.id === cancelModal.id);
    if (b) updateBooking(cancelModal.id, { status: 'CANCELLED', paymentStatus: b.paymentMethod === 'ONLINE' ? 'REFUNDED' : b.paymentStatus });
    showToast({ title: 'Cancelled', message: 'Booking cancelled successfully.', type: 'success' });
    setCancelModal({ open: false, id: null });
  };

  // ── Reschedule ────────────────────────────────────────────────────────────
  const handleRescheduleConfirm = (bookingId: string, newDate: Date, slot: string) => {
    updateBooking(bookingId, { appointmentDate: newDate.toISOString(), startTime: SLOT_TIMES[slot] || '10:00 AM' });
    setRescheduleModal({ open: false, booking: null });
    showToast({ title: 'Rescheduled!', message: `Moved to ${format(newDate, 'dd MMM')} · ${SLOT_TIMES[slot]}`, type: 'success' });
  };

  // ── Rebook ────────────────────────────────────────────────────────────────
  const handleRebookConfirm = (source: any, newDate: Date, slot: string, paymentMethod: 'CASH' | 'ONLINE') => {
    addBooking({
      id: `booking-${Date.now()}`,
      shopId: source.shopId,
      shop: source.shop,
      items: source.items,
      reschedules: [],
      appointmentDate: newDate.toISOString(),
      startTime: SLOT_TIMES[slot] || '10:00 AM',
      address: source.address,
      status: 'CONFIRMED',
      forWho: 'me',
      paymentMethod,
      paymentStatus: paymentMethod === 'ONLINE' ? 'PAID' : 'PENDING',
      isRated: false,
    });
    setRebookModal({ open: false, booking: null });
    showToast({ title: 'Booked!', message: `New booking on ${format(newDate, 'dd MMM')} · ${SLOT_TIMES[slot]}`, type: 'success' });
  };

  // ── Rate ──────────────────────────────────────────────────────────────────
  const handleRate = async (_rating: number, _comment: string) => {
    if (!ratingModal.booking) return;
    updateBooking(ratingModal.booking.id, { isRated: true });
    showToast({ title: 'Thank you!', message: 'Your feedback has been saved.', type: 'success' });
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" />

      <ScreenHeader
        title="My Bookings"
        onBack={() => router.replace('/(root)/(drawer)/explore')}
        useSafeArea={false}
      />

      <View className="px-4 py-4">
        <SearchInput
          placeholder="Search bookings..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 40,
          flexGrow: filteredBookings.length === 0 ? 1 : undefined,
        }}
        renderItem={({ item }) => (
          <BookingCard
            booking={item}
            onCancel={(id) => setCancelModal({ open: true, id })}
            onReschedule={(id) => {
              const b = bookings.find((x) => x.id === id);
              if (b) setRescheduleModal({ open: true, booking: b });
              // router.push commented out: // router.push({ pathname: '/(root)/reschedule', params: { bookingId: id } });
            }}
            onRebook={(booking) => {
              setRebookModal({ open: true, booking });
              // router.push commented out: // router.push({ pathname: '/(root)/rebook', params: { bookingId: booking.id } });
            }}
            onRate={(booking) => setRatingModal({ open: true, booking })}
            isHighlighted={item.id === highlightId}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="No bookings found"
            message={searchQuery ? `No bookings matching "${searchQuery}"` : "You haven't made any bookings yet."}
          />
        }
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={() => {}} tintColor="#BBAEA5" />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* <UserCalendarModal open={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} /> */}

      <CancelBookingBottomSheet
        open={cancelModal.open}
        onClose={() => setCancelModal({ open: false, id: null })}
        onConfirm={handleCancel}
        booking={bookings.find((b) => b.id === cancelModal.id)}
      />

      <RescheduleBottomSheet
        open={rescheduleModal.open}
        booking={rescheduleModal.booking}
        onClose={() => setRescheduleModal({ open: false, booking: null })}
        onConfirm={handleRescheduleConfirm}
      />

      <RebookBottomSheet
        open={rebookModal.open}
        booking={rebookModal.booking}
        onClose={() => setRebookModal({ open: false, booking: null })}
        onConfirm={handleRebookConfirm}
      />

      <RatingBottomSheet
        open={ratingModal.open}
        onClose={() => setRatingModal({ open: false, booking: null })}
        booking={ratingModal.booking}
        onSubmit={handleRate}
      />
    </SafeAreaView>
  );
};

export default MyBookingsScreen;
