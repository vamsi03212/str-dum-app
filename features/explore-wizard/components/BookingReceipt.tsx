import React from 'react';
import { View } from 'react-native';
import { MapPin, Calendar, Clock, CreditCard } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useExploreWizardStore } from '../store/useExploreWizardStore';

interface ReceiptItemProps {
  icon: React.ReactNode;
  label: string;
  subLabel: string;
}

const ReceiptItem = ({ icon, label, subLabel }: ReceiptItemProps) => (
  <View className="flex-row items-start mb-4">
    <View className="w-9 h-9 bg-[#FAF2EB] rounded-full items-center justify-center mr-3">
      {icon}
    </View>
    <View className="flex-1">
      <Typography variant="semibold" size={14} className="text-black">{label}</Typography>
      <Typography variant="regular" size={12} className="text-text-secondary mt-0.5">
        {subLabel}
      </Typography>
    </View>
  </View>
);

export const BookingReceipt = () => {
  const { 
    selectedShop, 
    selectedDate, 
    selectedTimes, 
    locationType, 
    address, 
    selectedServiceIds 
  } = useExploreWizardStore();

  const services = selectedShop?.services?.filter(s => selectedServiceIds.includes(s.id)) || [];
  const totalPrice = services.reduce((sum, s) => sum + Number(s.discountPrice || s.originalPrice), 0);
  
  // Format time
  const formattedTime = selectedTimes.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(', ');

  return (
    <Animated.View 
      entering={FadeInDown.delay(900).duration(800)}
      className="bg-white rounded-2xl p-5 border border-[#F0DDCB] mb-4"
    >
      <ReceiptItem 
        icon={<MapPin size={18} color="#7A5A43" />} 
        label={selectedShop?.name || 'Unknown Location'} 
        subLabel={locationType === 'home' ? (address || 'At Home') : (selectedShop?.location || 'Location details pending')} 
      />
      
      {services.length > 0 ? (
        services.map(s => (
          <ReceiptItem 
            key={s.id}
            icon={<CreditCard size={18} color="#7A5A43" />} 
            label={s.name} 
            subLabel={`CHF ${s.discountPrice || s.originalPrice}`} 
          />
        ))
      ) : (
        <ReceiptItem 
          icon={<CreditCard size={18} color="#7A5A43" />} 
          label="Custom Service" 
          subLabel="Price pending" 
        />
      )}
      
      <ReceiptItem 
        icon={<Calendar size={18} color="#7A5A43" />} 
        label={selectedDate || 'Date Pending'} 
        subLabel={formattedTime || 'Time Pending'} 
      />

      <View className="h-px bg-border-color mb-4" />
      
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="w-9 h-9 bg-[#FAF2EB] rounded-full items-center justify-center mr-3">
            <Clock size={18} color="#7A5A43" />
          </View>
          <Typography variant="bold" size={15} className="text-black">Total</Typography>
        </View>
        <Typography variant="bold" size={16} className="text-black">CHF {totalPrice > 0 ? totalPrice : '--'}</Typography>
      </View>
    </Animated.View>
  );
};
