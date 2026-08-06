import React, { useEffect, useState } from 'react';
import { View, ScrollView, TouchableOpacity, ActivityIndicator, StatusBar } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { X, CheckCircle2, Sunrise, Sun, Moon, Sparkles, AlertCircle, Calendar, Clock } from 'lucide-react-native';
import { format, isSameDay, addDays } from 'date-fns';
import Typography from '@/common/components/Typography';
import ScreenHeader from '@/common/components/ScreenHeader';
import { useReschedule, TimeSlotType } from '../hooks/useReschedule';
// import { API } from '@/core/url';
import { DUMMY_BOOKINGS } from '../data/dummyBookings';

export const RescheduleScreen = () => {
  const { bookingId } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [booking, setBooking] = useState<any>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    // Dummy: find booking locally instead of API fetch
    const found = DUMMY_BOOKINGS.find((b) => b.id === bookingId);
    if (found) setBooking(found);
    setIsInitialLoading(false);
    // API commented out:
    // const response = await API.get(`/bookings/${bookingId}`);
    // if (response.data.success) setBooking(response.data.data);
  }, [bookingId]);

  if (isInitialLoading) {
    return (
      <View className="flex-1 bg-[#F7F4F2] items-center justify-center">
        <ActivityIndicator size="large" color="#BBAEA5" />
      </View>
    );
  }

  if (!booking) {
    return (
      <SafeAreaView className="flex-1 bg-[#F7F4F2] items-center justify-center p-6">
        <Typography variant="bold" size={18} className="text-black mb-2">Booking not found</Typography>
        <TouchableOpacity onPress={() => router.back()} className="bg-black px-6 py-3 rounded-xl">
          <Typography variant="bold" color="#FFFFFF">Go Back</Typography>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return <RescheduleContent booking={booking} />;
};

const RescheduleContent = ({ booking }: { booking: any }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    selectedDate,
    setSelectedDate,
    selectedSlot,
    setSelectedSlot,
    isLoading,
    isSubmitting,
    isError,
    slotStatus,
    handleReschedule,
    getDayAvailability,
    totalPrice,
    originalTotal,
    hasOffer,
    currentServices
  } = useReschedule({
    booking, 
    onSuccess: () => {
      router.replace('/(root)/(drawer)/my-bookings');
    }
  });

  const days = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

  const slotOptions: { id: TimeSlotType, label: string, time: string, icon: any }[] = [
    { id: 'MORNING', label: 'Morning', time: '09:00 - 12:00', icon: Sunrise },
    { id: 'AFTERNOON', label: 'Afternoon', time: '12:00 - 17:00', icon: Sun },
    { id: 'EVENING', label: 'Evening', time: '17:00 - 20:00', icon: Moon },
    { id: 'FLEXIBLE', label: "I'm flexible", time: 'Show me best time', icon: Sparkles },
  ];

  const displayServices = currentServices.length > 0 ? currentServices : (booking?.items || []);

  const previousDate = new Date(booking.appointmentDate);
  const formattedPreviousDate = format(previousDate, 'dd MMM yyyy');

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" />
      
      <ScreenHeader 
        title={`Reschedule ${booking?.shop?.name || 'Salon'}`} 
        onBack={() => router.back()}
        useSafeArea={false}
      />

      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="py-4">
          {/* Current Appointment Banner */}
          <View className="bg-white rounded-2xl p-4 mb-6 border border-[#E5E5E5]">
            <Typography variant="semibold" size={14} color="#6B6B6B" className="mb-3">CURRENT APPOINTMENT</Typography>
            <View className="flex-row items-center">
              <View className="flex-row items-center flex-1">
                <Calendar size={18} color="#BBAEA5" />
                <Typography variant="bold" size={15} color="#0B0B0B" className="ml-2">{formattedPreviousDate}</Typography>
              </View>
              <View className="flex-row items-center flex-1">
                <Clock size={18} color="#BBAEA5" />
                <Typography variant="bold" size={15} color="#0B0B0B" className="ml-2">{booking.startTime}</Typography>
              </View>
            </View>
          </View>

          {/* Date Selection */}
          <Typography variant="bold" size={18} color="#000000" className="mb-4">Select new date</Typography>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
            <View className="flex-row gap-3">
              {days.map((date, idx) => {
                const isSelected = isSameDay(date, selectedDate);
                const isToday = isSameDay(date, new Date());
                const isTomorrow = isSameDay(date, addDays(new Date(), 1));
                const dayAvail = getDayAvailability(date);
                const isDisabled = !dayAvail || !dayAvail.isOpen;

                let dateLabel = format(date, 'EEE');
                if (isToday) dateLabel = 'Today';
                if (isTomorrow) dateLabel = 'Tomorrow';

                return (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => {
                      if (!isDisabled) {
                        setSelectedDate(date);
                      }
                    }}
                    disabled={isDisabled}
                    style={{ width: 90, height: 60 }}
                    className={`items-center justify-center rounded-2xl border ${isSelected ? 'bg-[#FAF2EB] border-[#F3E8DF]' : 'bg-white border-gray-100'
                      } ${isDisabled ? 'opacity-30' : ''}`}
                  >
                    <Typography variant="bold" size={14} color="#0B0B0B">
                      {dateLabel}
                    </Typography>
                    <Typography variant="medium" size={12} color="#6B6B6B" className="mt-1">
                      {format(date, 'd MMM')}
                    </Typography>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          {/* Slot Selection */}
          <Typography variant="bold" size={18} color="#000000" className="mb-1">
            New time slot
          </Typography>
          <Typography variant="medium" size={13} color="#6B6B6B" className="mb-5">
            Select one option
          </Typography>

          {isLoading ? (
            <View className="py-10 items-center">
              <ActivityIndicator color="#BBAEA5" />
            </View>
          ) : (
            <View className="flex-row flex-wrap justify-between mb-6">
              {slotOptions.map((opt) => {
                const isEnabled = slotStatus[opt.id.toLowerCase() as keyof typeof slotStatus];
                const isSelected = selectedSlot === opt.id;
                const Icon = opt.icon;

                return (
                  <TouchableOpacity
                    key={opt.id}
                    disabled={!isEnabled}
                    onPress={() => setSelectedSlot(opt.id)}
                    style={{ width: '48%' }}
                    className={`p-4 rounded-2xl mb-4 border ${isSelected ? 'bg-[#FAF2EB] border-[#F3E8DF]' : 'bg-white border-gray-100'
                      } ${!isEnabled ? 'bg-gray-50 border-gray-100 opacity-40' : ''}`}
                  >
                    <View className="flex-row items-center mb-2">
                      <View className={`p-2 rounded-lg ${isSelected ? 'bg-white' : 'bg-[#FAF2EB]'}`}>
                        <Icon size={18} color="#8C4A1D" />
                      </View>
                      <Typography variant="bold" size={14} color="#0B0B0B" className="ml-2">
                        {opt.label}
                      </Typography>
                    </View>
                    <Typography variant="medium" size={11} color="#6B6B6B">
                      {opt.time}
                    </Typography>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Services Summary */}
          <View className="bg-[#FAF2EB] rounded-2xl p-5 mb-8 border border-[#F3E8DF]">
            <View className="flex-row items-center mb-5 pb-4 border-b border-[#F3E8DF]">
              <CheckCircle2 size={18} color="#8C4A1D" />
              <Typography variant="bold" size={16} color="#0B0B0B" className="ml-2">
                Booking details
              </Typography>
            </View>

            <View className="space-y-4">
              {isError ? (
                <View className="flex-row items-center p-4 bg-red-50 rounded-xl border border-red-100">
                  <AlertCircle size={18} color="#DC2626" />
                  <Typography variant="medium" size={13} color="#DC2626" className="ml-2 flex-1">
                    Failed to fetch current prices.
                  </Typography>
                </View>
              ) : (
                <>
                  {displayServices.map((s: any, i: number) => {
                    const itemPrice = s.offerPrice || s.price || 0;
                    const originalItemPrice = s.price || itemPrice;
                    const hasServiceOffer = s.offerPrice && s.offerPrice < s.price;
                    return (
                      <View key={i} className="flex-row justify-between items-center mb-3">
                        <Typography variant="medium" size={15} color="#0B0B0B" className="flex-1">
                          {s.name}
                        </Typography>
                        <View className="flex-row items-center">
                          {hasServiceOffer && (
                            <Typography variant="medium" size={13} color="#6B6B6B" className="line-through mr-2">
                              CHF {originalItemPrice}
                            </Typography>
                          )}
                          <Typography variant="bold" size={15} color="#0B0B0B">
                            CHF {itemPrice}
                          </Typography>
                        </View>
                      </View>
                    );
                  })}

                  <View className="flex-row justify-between pt-5 mt-2 border-t border-[#F3E8DF] items-center">
                    <Typography variant="bold" size={17} color="#0B0B0B">Total Price</Typography>
                    <View className="items-end">
                      {hasOffer && (
                        <Typography variant="medium" size={13} color="#6B6B6B" className="line-through mb-1">
                          CHF {originalTotal}
                        </Typography>
                      )}
                      <Typography variant="bold" size={22} color="#8C4A1D">
                        CHF {totalPrice}
                      </Typography>
                    </View>
                  </View>
                </>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      <View 
        className="px-6 bg-[#F7F4F2] border-t border-[#E5E5E5]/50"
        style={{ paddingBottom: Math.max(insets.bottom, 24), paddingTop: 16 }}
      >
        <TouchableOpacity
          onPress={handleReschedule}
          disabled={isSubmitting || !selectedSlot || isError}
          style={{ height: 56, borderRadius: 16 }}
          className={`w-full items-center justify-center ${isSubmitting || !selectedSlot || isError ? 'bg-gray-300' : 'bg-black'
            }`}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Typography variant="bold" size={17} color="#FFFFFF">Confirm Reschedule</Typography>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
