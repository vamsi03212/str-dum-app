import React from 'react';
import { View, ScrollView, Image } from 'react-native';
import { Star } from 'lucide-react-native';
import Typography from '@/common/components/Typography';

interface Review {
  id: string;
  user: string;
  rating: number;
  date: string;
  comment: string;
  photos: string[];
  service: string;
}

interface FreelancerReviewListProps {
  reviews: Review[];
}

export const FreelancerReviewList = ({ reviews }: FreelancerReviewListProps) => {
  if (reviews.length === 0) {
    return (
      <View className="items-center justify-center py-12 px-6">
        <View className="w-16 h-16 rounded-full bg-white border border-border-color items-center justify-center mb-4">
          <Star size={24} color="#C49B7A" fill="transparent" />
        </View>
        <Typography variant="semibold" size={16} className="text-black mb-1 text-center">
          No reviews yet
        </Typography>
        <Typography variant="regular" size={13} className="text-text-secondary text-center leading-5">
          This professional has not received any reviews yet.
        </Typography>
      </View>
    );
  }

  return (
    <View className="px-6 mb-6">
      {reviews.map((review) => (
        <View key={review.id} className="pb-5 border-b border-border-color mb-5">
          <View className="flex-row justify-between items-start mb-3">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-full bg-[#FAF2EB] items-center justify-center">
                <Typography variant="bold" size={14} className="text-[#8C4A1D]">
                  {review.user[0]}
                </Typography>
              </View>
              <View className="ml-3">
                <Typography variant="bold" size={15} className="text-black">
                  {review.user}
                </Typography>
                <Typography variant="regular" size={12} className="text-text-secondary">
                  {review.date} • {review.service}
                </Typography>
              </View>
            </View>
            <View className="flex-row">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={12}
                  color="#C49B7A"
                  fill={s <= review.rating ? '#C49B7A' : 'transparent'}
                  className="mr-0.5"
                />
              ))}
            </View>
          </View>
          <Typography variant="regular" size={14} className="text-text-secondary leading-6 mb-3">
            {review.comment}
          </Typography>
          {review.photos.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
              {review.photos.map((photo, i) => (
                <Image key={i} source={{ uri: photo }} className="w-20 h-20 rounded-xl mr-3" />
              ))}
            </ScrollView>
          )}
        </View>
      ))}
    </View>
  );
};
