import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, Heart } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

interface SalonHeroProps {
  image?: string;
  imageUri?: string;
  isSaved: boolean;
  onToggleSave: () => void;
  name?: string;
}

export const SalonHero = ({ image, imageUri, isSaved, onToggleSave }: SalonHeroProps) => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const backTo = params.backTo as string;

  const finalImage = image || imageUri || 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800';

  return (
    <View className="w-full h-[300px] relative bg-[#DBD4CE]">
      <Image
        source={{ uri: finalImage }}
        className="w-full h-full"
        resizeMode="cover"
      />

      {/* Semi-transparent dark overlay at top for button visibility if needed */}
      <View className="absolute inset-0 bg-black/10" />

      {/* Floating Buttons with Safe Area Insets */}
      <View
        className="absolute left-6 right-6 flex-row justify-between items-center"
        style={{ top: Math.max(insets.top, 16) }}
      >
        <TouchableOpacity
          onPress={() => {
            if (backTo === 'favorites') {
              router.replace('/(root)/(drawer)/favorites');
            } else {
              router.back();
            }
          }}
          className="w-10 h-10 bg-white rounded-full items-center justify-center border border-border-color"
        >
          <ChevronLeft size={20} color="#0B0B0B" strokeWidth={2.5} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onToggleSave}
          className="w-10 h-10 bg-white rounded-full items-center justify-center border border-border-color"
        >
          <Heart
            size={20}
            color={isSaved ? '#E24B4A' : '#0B0B0B'}
            fill={isSaved ? '#E24B4A' : 'none'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
