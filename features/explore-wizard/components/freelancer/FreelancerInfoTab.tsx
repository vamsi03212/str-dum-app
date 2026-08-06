import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { MapPin, Clock, Info } from 'lucide-react-native';
import Typography from '@/common/components/Typography';

interface Availability {
  dayOfWeek: string;
  isOpen: boolean;
  startTime?: string;
  endTime?: string;
}

interface FreelancerInfoTabProps {
  location?: string;
  availabilities?: Availability[];
}

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const FreelancerInfoTab = ({ location, availabilities }: FreelancerInfoTabProps) => {
  // Build hours display from real availabilities
  const hoursRows = DAY_ORDER.map(day => {
    const avail = availabilities?.find(a => a.dayOfWeek === day);
    if (!avail || !avail.isOpen) {
      return { day, time: 'Closed', isClosed: true };
    }
    return { day, time: `${avail.startTime} - ${avail.endTime}`, isClosed: false };
  });

  return (
    <View className="px-6 mb-6">
      {/* Map Snippet Placeholder */}
      <View className="w-full h-40 rounded-2xl bg-[#FAF2EB] overflow-hidden mb-6 relative">
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600' }}
          className="w-full h-full opacity-60"
        />
        <View className="absolute inset-0 items-center justify-center">
          <View className="bg-white p-3 rounded-full">
            <MapPin size={24} color="#8C4A1D" />
          </View>
        </View>
        <View className="absolute bottom-3 left-3 right-3 bg-white/90 p-3 rounded-xl flex-row items-center justify-between">
          <Typography variant="medium" size={13} className="text-black flex-1 mr-2" numberOfLines={1}>
            {location || 'Location not specified'}
          </Typography>
          <TouchableOpacity className="bg-[#0B0B0B] px-3 py-1.5 rounded-lg">
            <Typography variant="semibold" size={11} color="#FFFFFF">
              Open Maps
            </Typography>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hours */}
      <View className="mb-8">
        <View className="flex-row items-center mb-4">
          <Clock size={18} color="#0B0B0B" />
          <Typography variant="bold" size={16} className="text-black ml-3">
            Working Hours
          </Typography>
        </View>
        <View className="space-y-3">
          {hoursRows.map((item, i) => (
            <View key={i} className="flex-row justify-between items-center mb-2">
              <Typography variant="medium" size={14} className="text-text-secondary">
                {item.day}
              </Typography>
              <Typography
                variant="semibold"
                size={14}
                className={item.isClosed ? 'text-red-500' : 'text-black'}
              >
                {item.time}
              </Typography>
            </View>
          ))}
        </View>
      </View>

      {/* Policies */}
      <View className="p-5 rounded-2xl bg-[#FAFAF8] border border-[#F0DDCB] mb-8">
        <View className="flex-row items-center mb-3">
          <Info size={18} color="#0B0B0B" />
          <Typography variant="bold" size={16} className="text-black ml-3">
            Service Policy
          </Typography>
        </View>
        <View className="space-y-2">
          <Typography variant="regular" size={13} className="text-text-secondary leading-5">
            • Please book at least 24h in advance.
          </Typography>
          <Typography variant="regular" size={13} className="text-text-secondary leading-5">
            • Ensure a clean and well-lit space is available.
          </Typography>
          <Typography variant="regular" size={13} className="text-text-secondary leading-5">
            • Free cancellation up to 12h before.
          </Typography>
        </View>
      </View>
    </View>
  );
};

