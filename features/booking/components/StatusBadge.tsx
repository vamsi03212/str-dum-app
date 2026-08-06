import React from 'react';
import { View } from 'react-native';
import Typography from '@/common/components/Typography';

export const StatusBadge = ({ status }: { status: string }) => {
  let bgColor = 'bg-[#ECE7E1]';
  let textColor = 'text-[#6B6B6B]';
  let label = status.charAt(0).toUpperCase() + status.slice(1);

  switch (status.toUpperCase()) {
    case 'CONFIRMED':
      bgColor = 'bg-[#E6F4EA]';
      textColor = 'text-[#1E8E3E]';
      break;
    case 'PENDING':
      bgColor = 'bg-[#FFF4E5]';
      textColor = 'text-[#B45309]';
      break;
    case 'CANCELLED':
      bgColor = 'bg-[#FEE2E2]';
      textColor = 'text-[#DC2626]';
      break;
    case 'COMPLETED':
      bgColor = 'bg-[#F3E8FF]';
      textColor = 'text-[#7E22CE]';
      break;
  }

  return (
    <View className={`${bgColor} px-3 py-1 rounded-full items-center justify-center`}>
      <Typography variant="semibold" size={10} className={`${textColor} uppercase tracking-wider`}>
        {label}
      </Typography>
    </View>
  );
};
