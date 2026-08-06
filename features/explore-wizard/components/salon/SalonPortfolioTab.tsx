import React from 'react';
import { View, Image, Dimensions } from 'react-native';
import Typography from '@/common/components/Typography';

interface SalonPortfolioTabProps {
  images: string[];
}

const { width } = Dimensions.get('window');
const imageSize = (width - 60) / 2; // 2 columns with padding

export const SalonPortfolioTab = ({ images }: SalonPortfolioTabProps) => {
  if (!images || images.length === 0) {
    return (
      <View className="px-6 py-10 items-center justify-center bg-white flex-1 min-h-[400px]">
        <Typography variant="medium" size={14} className="text-text-secondary">
          No portfolio images uploaded yet.
        </Typography>
      </View>
    );
  }

  return (
    <View className="px-6 flex-row flex-wrap justify-between bg-white flex-1 min-h-[400px] pt-4">
      {images.map((img, index) => (
        <View 
          key={index} 
          className="mb-4 rounded-2xl overflow-hidden bg-gray-100"
          style={{ width: imageSize, height: imageSize }}
        >
          <Image
            source={{ uri: img }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
      ))}
      {/* Fill empty space if odd number of images */}
      {images.length % 2 !== 0 && <View style={{ width: imageSize }} />}
    </View>
  );
};
