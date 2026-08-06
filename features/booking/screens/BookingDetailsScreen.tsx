import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Calendar, Clock, Phone, MessageSquare, ChevronLeft, MoreVertical, Star, User, CreditCard } from 'lucide-react-native';
import { s, vs } from 'react-native-size-matters';
import { Image } from 'expo-image';
import Typography from '@/common/components/Typography';
import ScreenHeader from '@/common/components/ScreenHeader';
import { API } from '@/core/url';
import { getImageUrl } from '@/core/imageUrl';
import { useToastStore } from '@/common/hooks/useToastStore';
import { CancelBookingBottomSheet } from '../components/CancelBookingBottomSheet';
import { DetailItem } from '../components/DetailItem';
import { StatusBadge } from '../components/StatusBadge';

export const BookingDetailsScreen = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { show: showToast } = useToastStore();
  
  const [booking, setBooking] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const fetchBookingDetails = async () => {
    try {
      setIsLoading(true);
      const response = await API.get(`/bookings/${id}`);
      if (response.data.success) {
        setBooking(response.data.data);
      }
    } catch (error) {
      console.error("[FETCH_BOOKING_DETAILS_ERROR]:", error);
      showToast({
        title: "Error",
        message: "Could not load booking details.",
        type: "error"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchBookingDetails();
  }, [id]);

  const handleCancelBooking = async () => {
    try {
      const response = await API.patch(`/bookings/${id}/cancel`);
      if (response.data.success) {
        showToast({
          title: "Cancelled",
          message: "Booking has been cancelled.",
          type: "success"
        });
        setIsCancelModalOpen(false);
        fetchBookingDetails(); // Refresh
      }
    } catch (error) {
      showToast({
        title: "Error",
        message: "Failed to cancel booking.",
        type: "error"
      });
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 bg-[#F7F4F2] items-center justify-center">
        <ActivityIndicator size="large" color="#BBAEA5" />
      </View>
    );
  }

  if (!booking) return null;

  const shop = booking.shop || {};
  const services = booking.items || [];
  const totalPrice = services.reduce((sum: number, item: any) => sum + (item.price || 0), 0);

  const pendingReschedules = booking.reschedules?.filter((r: any) => r.status === 'PENDING') || [];
  const latestReschedule = pendingReschedules.length > 0 
    ? [...pendingReschedules].sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]
    : null;
  const dateObj = latestReschedule ? new Date(latestReschedule.newDate) : new Date(booking.appointmentDate);
  const startTime = latestReschedule ? latestReschedule.newTime : booking.startTime;

  const formattedDate = dateObj.toLocaleDateString('en-GB', { 
    day: '2-digit', 
    month: 'long', 
    year: 'numeric',
  });

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="light-content" />
      
      {/* Premium Hero Header */}
      <View className="h-[280px] w-full">
        <Image
          source={getImageUrl(shop.images?.[0])}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
        />
        <View className="absolute inset-0 bg-black/30" />
        
        <SafeAreaView className="absolute top-0 left-0 right-0 px-4 flex-row justify-between items-center">
          <TouchableOpacity 
            onPress={() => {
              router.replace('/(root)/(drawer)/my-bookings');
            }}
            className="w-10 h-10 rounded-full bg-white/20 items-center justify-center backdrop-blur-md"
          >
            <ChevronLeft size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity 
            className="w-10 h-10 rounded-full bg-white/20 items-center justify-center backdrop-blur-md"
          >
            <MoreVertical size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </SafeAreaView>

        <View className="absolute bottom-6 left-6 right-6">
           <View className="flex-row justify-between items-end">
              <View className="flex-1">
                <Typography variant="black" size={24} color="#FFFFFF" className="tracking-tight">
                  {shop.name}
                </Typography>
                <Typography variant="medium" size={14} color="#FFFFFFCC" className="mt-1">
                  {shop.category || 'Beauty & Wellness'}
                </Typography>
              </View>
              <StatusBadge status={booking.status} />
           </View>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        className="-mt-4 bg-[#F7F4F2] rounded-t-2xl"
      >
        <View className="p-6">
          {/* Modern Unified Action Bar */}
          <View className="flex-row bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden mb-6">
            <TouchableOpacity 
              className="flex-1 flex-row items-center justify-center py-4 border-r border-[#F7F4F2]"
              activeOpacity={0.7}
            >
              <Phone size={18} color="#BBAEA5" />
              <Typography variant="semibold" size={13} color="#0B0B0B" className="ml-2">Call</Typography>
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-1 flex-row items-center justify-center py-4 border-r border-[#F7F4F2]"
              activeOpacity={0.7}
            >
              <MessageSquare size={18} color="#BBAEA5" />
              <Typography variant="semibold" size={13} color="#0B0B0B" className="ml-2">Chat</Typography>
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-1 flex-row items-center justify-center py-4"
              activeOpacity={0.7}
            >
              <MapPin size={18} color="#BBAEA5" />
              <Typography variant="semibold" size={13} color="#0B0B0B" className="ml-2">Map</Typography>
            </TouchableOpacity>
          </View>

          {/* Unified Appointment Info Section */}
          <View className="bg-white rounded-2xl border border-[#E5E5E5] p-6 mb-6">
            <Typography variant="bold" size={18} className="text-[#0B0B0B] mb-6">
              Appointment Details
            </Typography>

            <View className="gap-y-6">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-[#F7F4F2] items-center justify-center">
                  <Calendar size={18} color="#BBAEA5" />
                </View>
                <View className="ml-4">
                  <Typography variant="medium" size={12} color="#6B6B6B">DATE</Typography>
                  <Typography variant="bold" size={15} color="#0B0B0B">{formattedDate}</Typography>
                </View>
              </View>

              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-[#F7F4F2] items-center justify-center">
                  <Clock size={18} color="#BBAEA5" />
                </View>
                <View className="ml-4">
                  <Typography variant="medium" size={12} color="#6B6B6B">TIME</Typography>
                  <Typography variant="bold" size={15} color="#0B0B0B">{startTime}</Typography>
                </View>
              </View>

              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-[#F7F4F2] items-center justify-center">
                  <MapPin size={18} color="#BBAEA5" />
                </View>
                <View className="ml-4 flex-1">
                  <Typography variant="medium" size={12} color="#6B6B6B">LOCATION</Typography>
                  <Typography variant="bold" size={14} color="#0B0B0B" numberOfLines={1}>
                    {booking.address || shop.location}
                  </Typography>
                </View>
              </View>

              {booking.forWho && (
                <View className="flex-row items-center">
                  <View className="w-10 h-10 rounded-full bg-[#F7F4F2] items-center justify-center">
                    <User size={18} color="#BBAEA5" />
                  </View>
                  <View className="ml-4 flex-1">
                    <Typography variant="medium" size={12} color="#6B6B6B">WHO IS THIS FOR</Typography>
                    <Typography variant="bold" size={15} color="#0B0B0B">
                      {booking.forWho === 'kids' ? 'Kids 🧒' : booking.forWho === 'someone' ? 'Someone else 👥' : 'Me'}
                    </Typography>
                  </View>
                </View>
              )}

              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-[#F7F4F2] items-center justify-center">
                  <CreditCard size={18} color="#BBAEA5" />
                </View>
                <View className="ml-4 flex-1">
                  <Typography variant="medium" size={12} color="#6B6B6B">PAYMENT STATUS</Typography>
                  <Typography variant="bold" size={15} style={{
                    color: booking.paymentMethod === 'ONLINE' 
                      ? (booking.paymentStatus === 'PAID' ? '#15803D' : booking.paymentStatus === 'FAILED' ? '#DC2626' : '#854D0E')
                      : '#4B5563'
                  }}>
                    {booking.paymentMethod === 'ONLINE' 
                      ? (booking.paymentStatus === 'PAID' ? 'Paid Online 💳' : booking.paymentStatus === 'FAILED' ? 'Payment Failed ⚠️' : 'Payment Pending ⏳')
                      : 'Pay at Salon (Cash) 💵'}
                  </Typography>
                </View>
              </View>
            </View>

            {/* Perforated Divider Effect */}
            <View className="flex-row items-center my-8 -mx-6">
              <View className="w-4 h-8 rounded-r-full bg-[#F7F4F2] border-r border-t border-b border-[#E5E5E5]" />
              <View className="flex-1 h-[1px] border-t border-dashed border-[#DBD4CE]" />
              <View className="w-4 h-8 rounded-l-full bg-[#F7F4F2] border-l border-t border-b border-[#E5E5E5]" />
            </View>

            <Typography variant="bold" size={18} className="text-[#0B0B0B] mb-6">
              Service Summary
            </Typography>

            {services.map((item: any, index: number) => (
              <View key={index} className="flex-row justify-between items-center mb-4">
                <View className="flex-1">
                  <Typography variant="semibold" size={14} color="#0B0B0B">{item.name}</Typography>
                  <Typography variant="medium" size={12} color="#6B6B6B">Duration: {item.duration || '30'} mins</Typography>
                </View>
                <Typography variant="bold" size={15} color="#0B0B0B">${item.price}</Typography>
              </View>
            ))}

            <View className="mt-6 pt-6 border-t border-[#F7F4F2] flex-row justify-between items-center">
              <Typography variant="bold" size={16} color="#6B6B6B">Total Paid</Typography>
              <Typography variant="black" size={24} color="#BBAEA5">${totalPrice.toFixed(2)}</Typography>
            </View>
          </View>

          {/* Feedback Section if Rated */}
          {booking.isRated && (
            <View className="bg-white rounded-2xl border border-[#E5E5E5] p-6 mb-6">
              <Typography variant="bold" size={18} className="text-[#0B0B0B] mb-4">
                Your Feedback
              </Typography>
              <View className="flex-row items-center mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    size={20} 
                    color={star <= (booking.reviews?.[0]?.rating || 0) ? '#8C4A1D' : '#E5E5E5'} 
                    fill={star <= (booking.reviews?.[0]?.rating || 0) ? '#8C4A1D' : 'transparent'}
                    style={{ marginRight: 4 }}
                  />
                ))}
                <Typography variant="bold" size={16} className="text-[#8C4A1D] ml-2">
                  {booking.reviews?.[0]?.rating}/5
                </Typography>
              </View>
              {booking.reviews?.[0]?.comment && (
                <View className="bg-[#F7F4F2] p-4 rounded-xl">
                  <Typography variant="medium" size={14} color="#6B6B6B" className="italic">
                    "{booking.reviews?.[0]?.comment}"
                  </Typography>
                </View>
              )}
            </View>
          )}

          {/* Bottom Actions */}
          {booking.status !== 'CANCELLED' && booking.status !== 'COMPLETED' ? (
            <View className="gap-y-4">
              <TouchableOpacity 
                className="w-full bg-[#0B0B0B] py-4 rounded-2xl items-center justify-center"
                onPress={() => router.push({ pathname: '/(root)/reschedule', params: { bookingId: id } })}
              >
                <Typography variant="bold" size={16} color="#FFFFFF">Reschedule</Typography>
              </TouchableOpacity>
              
              <TouchableOpacity 
                className="w-full bg-white border border-[#FEE2E2] py-4 rounded-2xl items-center justify-center"
                onPress={() => setIsCancelModalOpen(true)}
              >
                <Typography variant="bold" size={16} color="#DC2626">Cancel Appointment</Typography>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="gap-y-4">
               <TouchableOpacity 
                className="w-full bg-[#0B0B0B] py-4 rounded-2xl items-center justify-center"
                onPress={() => router.push({ pathname: '/(root)/rebook', params: { bookingId: id } })}
              >
                <Typography variant="bold" size={16} color="#FFFFFF">Rebook</Typography>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      <CancelBookingBottomSheet
        open={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelBooking}
        bookingId={id as string}
      />
    </View>
  );
};

export default BookingDetailsScreen;
