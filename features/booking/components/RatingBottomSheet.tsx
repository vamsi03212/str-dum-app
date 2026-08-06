import React, { useState } from 'react';
import { View, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { Star, X, CheckCircle2 } from 'lucide-react-native';
import ModalUI from '@/common/components/ModalUI';
import Typography from '@/common/components/Typography';
import { Image } from 'expo-image';
import { getImageUrl } from '@/core/imageUrl';

interface RatingBottomSheetProps {
  open: boolean;
  onClose: () => void;
  booking: any;
  onSubmit: (rating: number, comment: string) => Promise<void>;
}

export const RatingBottomSheet = ({ open, onClose, booking, onSubmit }: RatingBottomSheetProps) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) return;
    setIsSubmitting(true);
    try {
      await onSubmit(rating, comment);
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
        setRating(0);
        setComment('');
      }, 2000);
    } catch (error) {
      console.error('Rating submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!booking) return null;

  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet padding={0}>
      <View className="bg-white rounded-t-3xl p-6">
        <View className="flex-row justify-between items-center mb-6">
          <Typography variant="bold" size={20}>Rate Experience</Typography>
          <TouchableOpacity onPress={onClose} className="p-2 bg-gray-100 rounded-full">
            <X size={20} color="#6B6B6B" />
          </TouchableOpacity>
        </View>

        {isSuccess ? (
          <View className="items-center py-10">
            <CheckCircle2 size={64} color="#10B981" />
            <Typography variant="bold" size={22} className="mt-4">Thank You!</Typography>
            <Typography variant="medium" size={14} className="text-[#6B6B6B] mt-2 text-center">
              Your feedback helps us improve our service.
            </Typography>
          </View>
        ) : (
          <>
            <View className="flex-row items-center mb-6">
              <Image
                source={getImageUrl(booking.shop?.images?.[0])}
                style={{ width: 60, height: 60, borderRadius: 12 }}
              />
              <View className="ml-4 flex-1">
                <Typography variant="bold" size={16}>{booking.shop?.name}</Typography>
                <Typography variant="medium" size={13} className="text-[#6B6B6B]">
                  {booking.items?.[0]?.name}
                </Typography>
              </View>
            </View>

            <Typography variant="semibold" size={16} className="text-center mb-4">
              How was your experience?
            </Typography>

            <View className="flex-row justify-center gap-x-2 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setRating(star)}>
                  <Star
                    size={40}
                    color={star <= rating ? '#8C4A1D' : '#E5E5E5'}
                    fill={star <= rating ? '#8C4A1D' : 'transparent'}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <Typography variant="semibold" size={15} className="mb-2">
              Add a comment (optional)
            </Typography>
            <TextInput
              multiline
              numberOfLines={4}
              placeholder="Tell us what you liked or how we can improve..."
              className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-base min-h-[120px]"
              style={{ textAlignVertical: 'top' }}
              value={comment}
              onChangeText={(text) => {
                // Proactively prevent XSS by blocking < and >
                const sanitized = text.replace(/[<>]/g, '');
                setComment(sanitized);
              }}
            />

            <TouchableOpacity
              onPress={handleSubmit}
              disabled={rating === 0 || isSubmitting}
              className={`w-full h-14 rounded-2xl items-center justify-center mt-8 ${
                rating === 0 || isSubmitting ? 'bg-gray-200' : 'bg-black'
              }`}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Typography variant="bold" size={16} color="#FFFFFF">Submit Review</Typography>
              )}
            </TouchableOpacity>
          </>
        )}
        
        {/* Bottom Spacing for safe area */}
        <View style={{ height: 20 }} />
      </View>
    </ModalUI>
  );
};
