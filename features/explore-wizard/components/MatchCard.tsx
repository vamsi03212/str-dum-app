import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { Heart, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import Typography from '@/common/components/Typography';
import { useExploreWizardStore } from '../store/useExploreWizardStore';
import { useAuthStore } from '@/features/auth/store/useAuthStore';
import { LoginPromptModal } from '@/common/components/LoginPromptModal';
import { useFavoriteStore } from '@/features/favorites/store/useFavoriteStore';
import { formatAvailabilityMessage } from '../utils/availability';

interface MatchCardProps {
  match: any;
}

export const MatchCard = ({ match }: MatchCardProps) => {
  const router = useRouter();
  const { locationType, setSelectedShop } = useExploreWizardStore();
  const { isAuthenticated } = useAuthStore();
  const { toggleFavorite, fetchFavoriteIds, favoriteIds } = useFavoriteStore();
  const saved = isAuthenticated && favoriteIds.includes(match.id);

  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);

  const isHome = locationType === 'home';
  const displayRating = match.rating || '0.0';
  const displayReviews = match.totalReviews || '0';
  const shopImage = match.images && match.images.length > 0
    ? { uri: match.images[0] }
    : require('@/assets/images/at-home.png');

  const availabilityMessage = formatAvailabilityMessage(match.availabilities);

  const handlePress = () => {
    setSelectedShop(match);
    router.push('/explore/salon-detail');
  };

  const isNew = match.totalBookings < 5;
  const isTopRated = match.rating >= 4.5;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={handlePress}
      className="flex-row w-full py-4 border-b border-[#E5E5E5]"
    >
      {/* Left Image Column */}
      <View className="w-[110px] h-[110px] rounded-xl overflow-hidden relative">
        <Image
          source={shopImage}
          className="w-full h-full"
          resizeMode="cover"
        />

        {/* Badges Container - Top Left */}
        <View className="absolute top-2 left-2 flex-col gap-1">
          {isTopRated && (
            <View className="bg-[#8C4A1D] px-2 py-0.5 rounded-md self-start">
              <Typography variant="semibold" size={8} color="#FFFFFF" className="uppercase">
                Top Rated
              </Typography>
            </View>
          )}
          {isNew && (
            <View className="bg-[#2F7049] px-2 py-0.5 rounded-md self-start">
              <Typography variant="semibold" size={8} color="#FFFFFF" className="uppercase">
                New
              </Typography>
            </View>
          )}
        </View>
      </View>

      {/* Right Content Column */}
      <View className="flex-1 ml-4 py-0.5 relative justify-between">
        <View>
          <View className="flex-row justify-between items-start">
            <View className="flex-1 pr-2">
              <Typography variant="semibold" numberOfLines={1} size={16} className="text-black leading-tight">
                {match.name}
              </Typography>
              {isHome && (
                <View className="bg-[#E6F4EA] self-start px-2 py-0.5 rounded-md mt-1">
                  <Typography variant="semibold" size={10} className="text-[#1E8E3E]">
                    Verified
                  </Typography>
                </View>
              )}
            </View>
            {/* Heart Icon */}
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                if (isAuthenticated) {
                  toggleFavorite(match.id, match);
                } else {
                  setIsLoginPromptOpen(true);
                }
              }}
              className="w-8 h-8 items-center justify-center"
            >
              <Heart
                size={18}
                color={saved ? '#E24B4A' : '#0B0B0B'}
                fill={saved ? '#E24B4A' : 'transparent'}
              />
            </TouchableOpacity>
          </View>

          <LoginPromptModal
            open={isLoginPromptOpen}
            onClose={() => setIsLoginPromptOpen(false)}
            title="Save your favorites"
            message="Sign in to save your favorite professionals and access them anytime from your profile."
          />

          <View className="flex-row items-center mt-0 space-x-1">
            <View className="flex-row items-center">
              <Star size={13} color="#C49B7A" fill="#C49B7A" />
              <Typography variant="semibold" size={12} className="text-[#C49B7A] ml-1">
                {displayRating}
              </Typography>
              <Typography variant="regular" size={12} className="text-text-secondary ml-1">
                ({displayReviews})
              </Typography>
            </View>
            <Typography variant="regular" size={12} className="text-text-secondary" numberOfLines={1}>
              • {match.location?.split(',')[0] || 'Lausanne'}
            </Typography>
          </View>

          {match.distance !== undefined && match.distance !== null && (
            <View className="flex-row items-center mt-1">
              <View className="bg-[#F0F0F0] px-2 py-0.5 rounded-full flex-row items-center">
                <Typography variant="medium" size={10} className="text-[#6B6B6B]">
                  {match.distance} km away
                </Typography>
              </View>
            </View>
          )}

          <Typography variant="regular" size={12} className="text-text-secondary mt-1" numberOfLines={2}>
            {match.description || 'Professional services at your fingertips.'}
          </Typography>
        </View>

        <Typography
          variant="medium"
          size={12}
          className="text-[#2F7049]"
        >
          {availabilityMessage}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
