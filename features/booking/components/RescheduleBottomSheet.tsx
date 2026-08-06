import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { X, Sunrise, Sun, Moon, Sparkles } from 'lucide-react-native';
import { format, addDays, isSameDay } from 'date-fns';
import ModalUI from '@/common/components/ModalUI';
import Typography from '@/common/components/Typography';

interface Props {
  open: boolean;
  booking: any;
  onClose: () => void;
  onConfirm: (bookingId: string, newDate: Date, slot: string) => void;
}

const SLOTS = [
  { id: 'MORNING',   label: 'Morning',      time: '09:30 AM', icon: Sunrise },
  { id: 'AFTERNOON', label: 'Afternoon',    time: '12:00 PM', icon: Sun },
  { id: 'EVENING',   label: 'Evening',      time: '05:00 PM', icon: Moon },
  { id: 'FLEXIBLE',  label: "I'm flexible", time: '10:00 AM', icon: Sparkles },
];

export const RescheduleBottomSheet = ({ open, booking, onClose, onConfirm }: Props) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState('MORNING');

  const days = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

  if (!booking) return null;

  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet padding={0}>
      <View className="bg-white rounded-t-3xl pt-6 px-6 pb-10">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Typography variant="bold" size={20}>Reschedule</Typography>
            <Typography variant="medium" size={13} color="#6B6B6B">
              {booking.shop?.name}
            </Typography>
          </View>
          <TouchableOpacity onPress={onClose} className="p-2 bg-gray-100 rounded-full">
            <X size={20} color="#6B6B6B" />
          </TouchableOpacity>
        </View>

        {/* Current appointment */}
        <View className="bg-[#F7F4F2] rounded-2xl px-4 py-3 mb-6 flex-row items-center gap-3">
          <Typography variant="medium" size={13} color="#6B6B6B">Current:</Typography>
          <Typography variant="semibold" size={13} color="#0B0B0B">
            {format(new Date(booking.appointmentDate), 'dd MMM yyyy')} · {booking.startTime}
          </Typography>
        </View>

        {/* Date scroll */}
        <Typography variant="semibold" size={15} className="mb-3">New date</Typography>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
          <View className="flex-row gap-3 pb-1">
            {days.map((date, idx) => {
              const isSelected = isSameDay(date, selectedDate);
              const isToday = isSameDay(date, new Date());
              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => setSelectedDate(date)}
                  style={{ width: 68, height: 62 }}
                  className={`items-center justify-center rounded-2xl border ${
                    isSelected ? 'bg-[#FAF2EB] border-[#F3E8DF]' : 'bg-white border-[#E5E5E5]'
                  }`}
                >
                  <Typography variant="bold" size={12} color="#0B0B0B">
                    {isToday ? 'Today' : format(date, 'EEE')}
                  </Typography>
                  <Typography variant="medium" size={11} color="#6B6B6B" className="mt-0.5">
                    {format(date, 'd MMM')}
                  </Typography>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* Time slots */}
        <Typography variant="semibold" size={15} className="mb-3">Time slot</Typography>
        <View className="flex-row flex-wrap gap-3 mb-8">
          {SLOTS.map((slot) => {
            const isSelected = selectedSlot === slot.id;
            const Icon = slot.icon;
            return (
              <TouchableOpacity
                key={slot.id}
                onPress={() => setSelectedSlot(slot.id)}
                className={`flex-row items-center gap-2 px-4 py-3 rounded-2xl border ${
                  isSelected ? 'bg-[#FAF2EB] border-[#F3E8DF]' : 'bg-white border-[#E5E5E5]'
                }`}
              >
                <Icon size={15} color="#8C4A1D" />
                <View>
                  <Typography variant="semibold" size={13} color="#0B0B0B">{slot.label}</Typography>
                  <Typography variant="medium" size={11} color="#6B6B6B">{slot.time}</Typography>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={() => onConfirm(booking.id, selectedDate, selectedSlot)}
          className="bg-[#0B0B0B] rounded-2xl h-[52px] items-center justify-center"
          activeOpacity={0.8}
        >
          <Typography variant="semibold" size={15} color="#FFFFFF">Confirm Reschedule</Typography>
        </TouchableOpacity>
      </View>
    </ModalUI>
  );
};
