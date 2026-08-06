import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { Clock, Check } from 'lucide-react-native';
import Typography from '@/common/components/Typography';

interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  originalPrice?: string;
  hasOffer?: boolean;
  image?: string;
}

interface ServiceItemProps {
  service: Service;
  isSelected: boolean;
  onPress: () => void;
}

export const ServiceItem = ({ service, isSelected, onPress }: ServiceItemProps) => {
  // Use real service image from server, with smart fallbacks
  const getServiceImage = () => {
    if (service.image) return { uri: service.image };

    // Fallbacks based on service name if no image exists on server
    const name = service.name.toLowerCase();
    if (name.includes('gel')) return { uri: 'https://images.unsplash.com/photo-1604654894610-df490f89fa74?w=200' };
    if (name.includes('manicure')) return { uri: 'https://images.unsplash.com/photo-1632345033835-961f6789b884?w=200' };
    if (name.includes('pedicure')) return { uri: 'https://images.unsplash.com/photo-1519415510236-85591199260e?w=200' };
    if (name.includes('hair')) return { uri: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=200' };

    return { uri: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200' };
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      className={`flex-row items-center px-3 py-3 rounded-2xl mb-3 border ${isSelected ? 'bg-[#FAF2EB] border-[#F0DDCB]' : 'bg-white border-border-color'
        }`}
    >
      <Image
        source={getServiceImage()}
        className="w-16 h-16 rounded-xl bg-gray-100"
        resizeMode="cover"
      />

      <View className="flex-1 ml-4">
        <Typography
          variant="semibold"
          size={15}
          className="mb-1 text-black"
        >
          {service.name}
        </Typography>
        <View className="flex-row items-center">
          <Clock
            size={12}
            color={isSelected ? '#7A5A43' : '#6B6B6B'}
          />
          <Typography
            variant="regular"
            size={12}
            className={`ml-1.5 ${isSelected ? 'text-[#7A5A43]' : 'text-text-secondary'}`}
          >
            {service.duration}
          </Typography>
          <Typography
            variant="regular"
            size={12}
            className={`mx-2 ${isSelected ? 'text-[#F0DDCB]' : 'text-[#DBD4CE]'}`}
          >
            ·
          </Typography>
          {service.hasOffer && (
            <Typography
              variant="regular"
              size={12}
              className="text-text-secondary line-through mr-2"
            >
              {service.originalPrice}
            </Typography>
          )}
          <Typography
            variant="semibold"
            size={13}
            className="text-black"
          >
            {service.price}
          </Typography>
        </View>
      </View>

      {isSelected ? (
        <View className="w-8 h-8 rounded-xl bg-white border border-[#F0DDCB] items-center justify-center">
          <Check size={18} color="#7A5A43" strokeWidth={3} />
        </View>
      ) : (
        <View className="w-8 h-8 rounded-xl bg-[#FAF2EB] items-center justify-center">
          <Typography variant="bold" size={14} className="text-black">+</Typography>
        </View>
      )}
    </TouchableOpacity>
  );
};
