import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, ScrollView, ActivityIndicator, Dimensions } from 'react-native';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import ModalUI from '@/common/components/ModalUI';
import { API } from '@/core/url';
import { useToastStore } from '@/common/hooks/useToastStore';

interface UserCalendarModalProps {
  open: boolean;
  onClose: () => void;
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const UserCalendarModal = ({ open, onClose }: UserCalendarModalProps) => {
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedDateBookings, setSelectedDateBookings] = useState<{date: Date, bookings: any[]} | null>(null);
  const { show: showToast } = useToastStore();

  useEffect(() => {
    if (open) {
      fetchBookings();
      setCalendarDate(new Date());
    }
  }, [open]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await API.get('/bookings/my-bookings');
      if (response.data.success) {
        setBookings(response.data.data);
      }
    } catch (error) {
      console.log('Error fetching bookings', error);
      showToast({ title: 'Error', message: 'Could not load your calendar', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handlePrevMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1));
  };

  const currentMonth = calendarDate.getMonth();
  const currentYear = calendarDate.getFullYear();

  const getBookingsForDay = (day: number) => {
    return bookings.filter((b) => {
      if (!b.appointmentDate) return false;
      const bDate = new Date(b.appointmentDate);
      return (
        bDate.getDate() === day &&
        bDate.getMonth() === currentMonth &&
        bDate.getFullYear() === currentYear
      );
    });
  };

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();

  const days = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    days.push({ day: prevMonthLastDay - i, month: 'prev' });
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, month: 'current' });
  }

  const remainingSlots = 42 - days.length;
  for (let i = 1; i <= remainingSlots; i++) {
    days.push({ day: i, month: 'next' });
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <ModalUI 
      open={open} 
      onClose={onClose} 
      padding={0}
      isBottomSheet
      height={SCREEN_HEIGHT * 0.85}
    >
      <View className="flex-1">
        {/* Header */}
        <View className="p-5 border-b border-border-color bg-[#FDFBF9] flex-row items-center justify-between">
          <View className="flex-row items-center">
            <View className="w-10 h-10 rounded-xl bg-[#FAF2EB] flex items-center justify-center mr-3">
              <Calendar size={20} color="#8C4A1D" />
            </View>
            <View>
              <Typography variant="bold" size={18} className="text-black">
                Appointment Calendar
              </Typography>
              <View className="flex-row items-center mt-1">
                <View className="w-2 h-2 rounded-full bg-[#10B981] mr-1" />
                <Typography size={10} variant="bold" className="text-text-secondary uppercase mr-3">
                  Confirmed
                </Typography>
                <View className="w-2 h-2 rounded-full bg-[#F59E0B] mr-1" />
                <Typography size={10} variant="bold" className="text-text-secondary uppercase">
                  Pending
                </Typography>
              </View>
            </View>
          </View>
          <TouchableOpacity onPress={onClose} className="p-2">
            <X size={24} color="#6B6B6B" />
          </TouchableOpacity>
        </View>

        {/* Calendar Navigation */}
        <View className="p-5 pb-2 flex-row items-center justify-between">
          <Typography variant="bold" size={20} className="text-black">
            {calendarDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </Typography>
          <View className="flex-row gap-2">
            <TouchableOpacity onPress={handlePrevMonth} className="p-2 border border-border-color rounded-lg bg-white">
              <ChevronLeft size={20} color="#0B0B0B" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleNextMonth} className="p-2 border border-border-color rounded-lg bg-white">
              <ChevronRight size={20} color="#0B0B0B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Grid */}
        <ScrollView className="flex-1 px-4">
          {loading ? (
            <View className="py-20 items-center justify-center">
              <ActivityIndicator size="large" color="#0B0B0B" />
            </View>
          ) : (
            <View className="bg-border-color border border-border-color rounded-2xl overflow-hidden mb-6 flex-row flex-wrap">
              {weekDays.map((day) => (
                <View key={day} style={{ width: '14.28%' }} className="bg-[#FDFBF9] py-3 items-center border-b border-border-color">
                  <Typography variant="bold" size={10} className="text-text-secondary uppercase tracking-widest">
                    {day}
                  </Typography>
                </View>
              ))}

              {days.map((item, idx) => {
                const isCurrentMonth = item.month === 'current';
                const dayBookings = isCurrentMonth ? getBookingsForDay(item.day) : [];
                const today = new Date();
                const isToday =
                  isCurrentMonth &&
                  today.getDate() === item.day &&
                  today.getMonth() === currentMonth &&
                  today.getFullYear() === currentYear;

                return (
                  <TouchableOpacity
                    key={`${item.month}-${item.day}-${idx}`}
                    onPress={() => {
                      if (isCurrentMonth && dayBookings.length > 0) {
                        setSelectedDateBookings({
                          date: new Date(currentYear, currentMonth, item.day),
                          bookings: dayBookings
                        });
                      }
                    }}
                    activeOpacity={isCurrentMonth && dayBookings.length > 0 ? 0.7 : 1}
                    style={{ width: '14.28%' }}
                    className={`h-[80px] bg-white border-r border-b border-border-color p-1 ${
                      !isCurrentMonth ? 'opacity-30 bg-[#FDFBF9]' : ''
                    } ${isToday ? 'bg-[#FAF2EB]' : ''}`}
                  >
                    <View className="flex-row justify-between items-center mb-1">
                      <Typography
                        variant="bold"
                        size={12}
                        color={isToday ? '#8C4A1D' : isCurrentMonth ? '#0B0B0B' : '#6B6B6B'}
                      >
                        {item.day}
                      </Typography>
                      {dayBookings.length > 0 && (
                        <View className="w-4 h-4 rounded-full bg-black items-center justify-center">
                          <Typography variant="bold" size={9} color="#FFFFFF">
                            {dayBookings.length}
                          </Typography>
                        </View>
                      )}
                    </View>
                    
                    {isToday && <View className="absolute top-0 left-0 right-0 h-[2px] bg-[#8C4A1D]" />}

                    {dayBookings.slice(0, 2).map((b, i) => {
                      const isConfirmed = b.status === 'CONFIRMED' || b.status === 'COMPLETED';
                      return (
                        <View
                          key={i}
                          className={`px-1 py-0.5 rounded mb-0.5 border ${
                            isConfirmed ? 'bg-green-100 border-green-200' : 'bg-yellow-100 border-yellow-200'
                          }`}
                        >
                          <Typography
                            variant="bold"
                            size={7}
                            numberOfLines={1}
                            color={isConfirmed ? '#047857' : '#B45309'}
                          >
                            {b.shop?.name || 'Booking'}
                          </Typography>
                        </View>
                      );
                    })}
                    {dayBookings.length > 2 && (
                      <Typography size={8} variant="bold" className="text-center text-text-secondary mt-0.5">
                        +{dayBookings.length - 2}
                      </Typography>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </ScrollView>

        {/* Footer */}
        <View className="p-5 border-t border-border-color bg-[#FDFBF9] flex-row items-center justify-between">
          <Typography variant="medium" size={13} className="text-text-secondary">
            Today is <Typography variant="bold" size={13} className="text-black">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</Typography>
          </Typography>
          <TouchableOpacity
            onPress={() => setCalendarDate(new Date())}
            className="bg-black px-5 py-3 rounded-xl"
          >
            <Typography variant="bold" size={11} color="#FFFFFF" className="uppercase tracking-widest">
              Jump to Today
            </Typography>
          </TouchableOpacity>
        </View>

        {/* Detailed Daily View Overlay */}
        {selectedDateBookings && (
          <View className="absolute inset-0 bg-[#FDFBF9] z-20">
            <View className="p-5 border-b border-border-color bg-white flex-row items-center justify-between">
              <View className="flex-row items-center">
                <TouchableOpacity 
                  onPress={() => setSelectedDateBookings(null)}
                  className="w-10 h-10 rounded-full bg-[#FAF2EB] items-center justify-center mr-3"
                >
                  <ChevronLeft size={20} color="#8C4A1D" />
                </TouchableOpacity>
                <View>
                  <Typography variant="bold" size={18} className="text-black">
                    {selectedDateBookings.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </Typography>
                  <Typography variant="medium" size={12} className="text-text-secondary mt-0.5">
                    {selectedDateBookings.bookings.length} {selectedDateBookings.bookings.length === 1 ? 'Appointment' : 'Appointments'}
                  </Typography>
                </View>
              </View>
            </View>

            <ScrollView className="flex-1 px-4 pt-4" contentContainerStyle={{ paddingBottom: 40 }}>
              {selectedDateBookings.bookings.map((booking, idx) => {
                const isConfirmed = booking.status === 'CONFIRMED' || booking.status === 'COMPLETED';
                return (
                  <View key={booking.id || idx} className="bg-white p-4 rounded-2xl mb-4 border border-border-color flex-row items-center">
                    <View className="w-14 h-14 rounded-xl bg-[#FAF2EB] items-center justify-center mr-4">
                      <Typography variant="bold" size={14} color="#8C4A1D">
                        {booking.startTime}
                      </Typography>
                    </View>
                    <View className="flex-1 pr-2">
                      <Typography variant="bold" size={16} className="text-black leading-tight mb-1">
                        {booking.shop?.name || 'Booking'}
                      </Typography>
                      <Typography variant="medium" size={13} className="text-text-secondary" numberOfLines={1}>
                        {booking.items?.map((i: any) => i.name).join(', ') || 'Service'}
                      </Typography>
                    </View>
                    <View className={`px-2.5 py-1.5 rounded-lg ${isConfirmed ? 'bg-green-100' : 'bg-yellow-100'}`}>
                      <Typography variant="bold" size={10} color={isConfirmed ? '#047857' : '#B45309'} className="uppercase">
                        {booking.status}
                      </Typography>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        )}
      </View>
    </ModalUI>
  );
};
