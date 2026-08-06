import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import { useRouter } from 'expo-router';

export const TopMatchesFooter = () => {
  const router = useRouter();

  return (
    <View className="bg-[#F7F4F2] pt-4 pb-8 px-6 border-t border-[#F0DDCB]">
      {/* <TouchableOpacity className="flex-row items-center justify-between bg-white rounded-2xl p-4 mb-4 border border-[#F0DDCB]">
        <View>
          <Typography variant="semibold" size={14} className="text-[#7A5A43]">
            Stryk Points
          </Typography>
          <Typography variant="bold" size={16} className="text-black mt-0.5">
            +75 pts
          </Typography>
        </View>
        <ChevronRight size={20} color="#7A5A43" />
      </TouchableOpacity> */}

      <TouchableOpacity
        onPress={() => router.push('/explore/salon-detail')}
        style={{ backgroundColor: '#0B0B0B' }}
        className="items-center justify-center py-4 rounded-2xl"
        activeOpacity={0.8}
      >
        <Typography variant="semibold" size={16} color="#FFFFFF">
          Continue
        </Typography>
      </TouchableOpacity>
    </View>
  );
};
