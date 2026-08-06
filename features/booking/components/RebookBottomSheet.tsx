import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { X, Sunrise, Sun, Moon, Sparkles, Banknote, CreditCard } from 'lucide-react-native';
import { format, addDays, isSameDay } from 'date-fns';
import ModalUI from '@/common/components/ModalUI';
import Typography from '@/common/components/Typography';

interface Props {
  open: boolean;
  booking: any;
  onClose: () => void;
  onConfirm: (booking: any, newDate: Date, slot: string, paymentMethod: 'CASH' | 'ONLINE') => void;
}

const SLOTS = [
  { id: 'MORNING',   label: 'Morning',      time: '09:30 AM', icon: Sunrise },
  { id: 'AFTERNOON', label: 'Afternoon',    time: '12:00 PM', icon: Sun },
  { id: 'EVENING',   label: 'Evening',      time: '05:00 PM', icon: Moon },
  { id: 'FLEXIBLE',  label: "I'm flexible", time: '10:00 AM', icon: Sparkles },
];

const PAYMENT = [
  { id: 'CASH' as const,   label: 'Pay at Salon', sub: 'Cash / Card on arrival', icon: Banknote },
  { id: 'ONLINE' as const, label: 'Pay Online',   sub: 'Secure payment now',     icon: CreditCard },
];

export const RebookBottomSheet = ({ open, booking, onClose, onConfirm }: Props) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState('MORNING');
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'ONLINE'>('CASH');

  const days = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

  if (!booking) return null;

  const services = booking.items || [];
  const total = services.reduce((sum: number, s: any) => sum + (s.price || 0), 0);

  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet padding={0}>
      <ScrollView
        className="bg-white rounded-t-3xl"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 24, paddingHorizontal: 24, paddingBottom: 40 }}
      >
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Typography variant="bold" size={20}>Rebook</Typography>
            <Typography variant="medium" size={13} color="#6B6B6B">
              {booking.shop?.name}
            </Typography>
          </View>
          <TouchableOpacity onPress={onClose} className="p-2 bg-gray-100 rounded-full">
            <X size={20} color="#6B6B6B" />
          </TouchableOpacity>
        </View>

        {/* Services summary */}
        <View className="bg-[#FAF2EB] rounded-2xl p-4 mb-6 border border-[#F3E8DF]">
          {services.map((s: any, i: number) => (
            <View key={i} className="flex-row justify-between mb-1">
              <Typography variant="medium" size={13} color="#0B0B0B">{s.name}</Typography>
              <Typography variant="semibold" size={13} color="#0B0B0B">₹{s.price || 0}</Typography>
            </View>
          ))}
          <View className="flex-row justify-between mt-2 pt-2 border-t border-[#F3E8DF]">
            <Typography variant="bold" size={14} color="#0B0B0B">Total</Typography>
            <Typography variant="bold" size={14} color="#8C4A1D">₹{total}</Typography>
          </View>
        </View>

        {/* Date scroll */}
        <Typography variant="semibold" size={15} className="mb-3">Choose date</Typography>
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
        <View className="flex-row flex-wrap gap-3 mb-6">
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

        {/* Payment method */}
        <Typography variant="semibold" size={15} className="mb-3">Payment method</Typography>
        <View className="flex-row gap-3 mb-8">
          {PAYMENT.map(({ id, label, sub, icon: Icon }) => {
            const isSelected = paymentMethod === id;
            return (
              <TouchableOpacity
                key={id}
                onPress={() => setPaymentMethod(id)}
                style={{ flex: 1 }}
                className={`p-4 rounded-2xl border ${
                  isSelected ? 'bg-[#FAF2EB] border-[#F3E8DF]' : 'bg-white border-[#E5E5E5]'
                }`}
              >
                <Icon size={20} color="#8C4A1D" className="mb-2" />
                <Typography variant="bold" size={13} color="#0B0B0B" className="mt-2">{label}</Typography>
                <Typography variant="medium" size={11} color="#6B6B6B">{sub}</Typography>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={() => onConfirm(booking, selectedDate, selectedSlot, paymentMethod)}
          className="bg-[#0B0B0B] rounded-2xl h-[52px] items-center justify-center"
          activeOpacity={0.8}
        >
          <Typography variant="semibold" size={15} color="#FFFFFF">
            {paymentMethod === 'ONLINE' ? 'Confirm & Pay' : 'Confirm Rebooking'}
          </Typography>
        </TouchableOpacity>
      </ScrollView>
    </ModalUI>
  );
};
