import React from 'react';
import { View } from 'react-native';
import Typography from '@/common/components/Typography';

export const DetailItem = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
  <View className="flex-row items-start mb-5">
    <View className="w-10 h-10 rounded-xl bg-[#F7F4F2] items-center justify-center shrink-0">
      <Icon size={20} color="#BBAEA5" />
    </View>
    <View className="ml-4 flex-1">
      <Typography variant="medium" size={12} className="text-[#6B6B6B] uppercase tracking-wider">
        {label}
      </Typography>
      <Typography variant="bold" size={15} className="text-[#0B0B0B] mt-0.5">
        {value}
      </Typography>
    </View>
  </View>
);
