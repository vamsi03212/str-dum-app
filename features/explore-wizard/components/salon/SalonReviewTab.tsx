import React from 'react';
import { View } from 'react-native';
import { Star, MessageSquare } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
// import { API } from '@/core/url';
import { Image } from 'expo-image';
import { getImageUrl } from '@/core/imageUrl';

interface SalonReviewTabProps {
  shopId: string;
  userReview?: any;
}

const DUMMY_REVIEWS = [
  {
    id: 'review-1',
    user: { name: 'Priya Sharma', avatar: null },
    rating: 5,
    comment: 'Amazing experience! The staff was incredibly professional and the results exceeded my expectations.',
    createdAt: '2026-05-10T10:00:00Z',
    service: { name: 'Hair Coloring' },
  },
  {
    id: 'review-2',
    user: { name: 'Rahul Mehta', avatar: null },
    rating: 4,
    comment: 'Great ambiance and skilled stylists. Will definitely come back again!',
    createdAt: '2026-04-22T14:30:00Z',
    service: { name: 'Haircut & Style' },
  },
  {
    id: 'review-3',
    user: { name: 'Anjali Nair', avatar: null },
    rating: 5,
    comment: 'Best salon experience I have had in a long time. Very happy with the service.',
    createdAt: '2026-03-15T09:00:00Z',
    service: { name: 'Facial' },
  },
];

export const SalonReviewTab = ({ shopId, userReview }: SalonReviewTabProps) => {
  // API fetch commented out for demo build — dummy reviews used instead
  // useEffect(() => {
  //   const fetchReviews = async () => {
  //     try {
  //       const response = await API.get(`/shops/${shopId}/reviews`);
  //       if (response.data.success) {
  //         setReviews(response.data.reviews.filter((r: any) => r.id !== userReview?.id));
  //         setTotal(response.data.total);
  //       }
  //     } catch (error) {
  //       console.error("[FETCH_SHOP_REVIEWS_ERROR]:", error);
  //     }
  //   };
  //   if (shopId) fetchReviews();
  // }, [shopId, userReview?.id]);

  const reviews = DUMMY_REVIEWS;

  const hasAnyReviews = userReview || reviews.length > 0;

  if (!hasAnyReviews) {
    return (
      <View className="px-8 py-20 items-center justify-center bg-white flex-1">
        <View className="w-16 h-16 bg-[#F7F4F2] rounded-full items-center justify-center mb-4">
          <MessageSquare size={32} color="#DBD4CE" />
        </View>
        <Typography variant="semibold" size={18} className="text-[#0B0B0B] mb-2">
          No reviews yet
        </Typography>
        <Typography variant="regular" size={14} className="text-[#6B6B6B] text-center px-6">
          Be the first to share your experience with this salon.
        </Typography>
      </View>
    );
  }

  const displayReviews = userReview ? [userReview, ...reviews] : reviews;

  return (
    <View className="bg-white flex-1 px-6 pt-4 min-h-[400px]">
      {displayReviews.map((review, index) => {
        const isUserReview = userReview && review.id === userReview.id;
        const dateStr = review.createdAt ? new Date(review.createdAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }) : 'Just now';

        return (
          <View key={review.id || index} className="pb-5 border-b border-[#E5E5E5] mb-5">
            <View className="flex-row justify-between items-start mb-3">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-[#F7F4F2] items-center justify-center border border-[#ECE7E1] overflow-hidden">
                  {review.user?.avatar ? (
                    <Image
                      source={getImageUrl(review.user.avatar)}
                      style={{ width: '100%', height: '100%' }}
                    />
                  ) : (
                    <Typography variant="bold" size={14} className="text-[#BBAEA5]">
                      {review.user?.name ? review.user.name[0].toUpperCase() : 'U'}
                    </Typography>
                  )}
                </View>
                <View className="ml-3">
                  <View className="flex-row items-center">
                    <Typography variant="semibold" size={15} className="text-[#0B0B0B]">
                      {review.user?.name || (isUserReview ? 'You' : 'Verified User')}
                    </Typography>
                    {isUserReview && (
                      <View className="ml-2 bg-[#F7F4F2] px-2 py-0.5 rounded-full border border-[#BBAEA5]">
                        <Typography variant="semibold" size={8} className="text-[#BBAEA5]">YOURS</Typography>
                      </View>
                    )}
                  </View>
                  <Typography variant="regular" size={12} className="text-[#6B6B6B]">
                    {dateStr} • {review.service?.name || 'Service'}
                  </Typography>
                </View>
              </View>

              <View className="flex-row">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={12}
                    color="#BBAEA5"
                    fill={s <= review.rating ? '#BBAEA5' : 'transparent'}
                    className="mr-0.5"
                  />
                ))}
              </View>
            </View>

            <Typography variant="regular" size={14} className="text-[#6B6B6B] leading-6">
              {review.comment || 'Excellent service! Highly recommended.'}
            </Typography>
          </View>
        );
      })}
    </View>
  );
};
