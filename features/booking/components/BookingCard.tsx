import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { s } from 'react-native-size-matters';
import { Image } from 'expo-image';
import Typography from '@/common/components/Typography';
import { getImageUrl } from '@/core/imageUrl';
import { StatusBadge } from './StatusBadge';

interface BookingCardProps {
  booking: any;
  onCancel: (id: string) => void;
  onReschedule: (id: string) => void;
  onRebook: (booking: any) => void;
  onRate?: (booking: any) => void;
  isHighlighted?: boolean;
}

export const BookingCard = ({
  booking,
  onCancel,
  onReschedule,
  onRebook,
  onRate,
  isHighlighted
}: BookingCardProps) => {
  const shop = booking.shop || {};
  const services = booking.items || [];

  const pendingReschedules = booking.reschedules?.filter((r: any) => r.status === 'PENDING') || [];
  const latestReschedule = pendingReschedules.length > 0 
    ? [...pendingReschedules].sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]
    : null;
  const dateObj = latestReschedule ? new Date(latestReschedule.newDate) : new Date(booking.appointmentDate);
  const startTime = latestReschedule ? latestReschedule.newTime : booking.startTime;

  const day = String(dateObj.getDate()).padStart(2, '0');
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = monthNames[dateObj.getMonth()];
  const year = dateObj.getFullYear();
  const formattedDate = `${day} ${month} ${year}`;
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.97}
      onPress={() => {
        // Navigation to booking-details commented out for demo build
        // router.push({ pathname: '/(root)/booking-details', params: { id: booking.id } });
      }}
    >
      <View
        className={`bg-white rounded-2xl p-4 mb-4 border ${isHighlighted ? 'border-[#8C4A1D] bg-[#FFF9F5]' : 'border-[#E5E5E5]'}`}
        style={{
          shadowColor: isHighlighted ? '#8C4A1D' : '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: isHighlighted ? 0.1 : 0,
          shadowRadius: 8,
          elevation: isHighlighted ? 4 : 0
        }}
      >
        <View className="flex-row justify-between items-start mb-4">
          <View className="flex-row items-center flex-1">
            <Image
              source={getImageUrl(shop.images?.[0])}
              style={{ width: s(48), height: s(48), borderRadius: 12 }}
              contentFit="cover"
            />
            <View className="ml-3 flex-1">
              <Typography variant="bold" size={16} className="text-[#0B0B0B]" numberOfLines={1}>
                {shop.name || 'Professional'}
              </Typography>
              <Typography variant="medium" size={12} className="text-[#6B6B6B]">
                {services.length > 0 ? services[0].name : 'Service'}
                {services.length > 1 ? ` +${services.length - 1} more` : ''}
              </Typography>
            </View>
          </View>
          <StatusBadge status={booking.status} />
        </View>

        <View className="bg-[#F7F4F2] rounded-xl p-3 mb-4">
          <View className="flex-row items-center mb-2">
            <CalendarIcon size={18} color="#BBAEA5" />
            <Typography variant="medium" size={13} className="text-[#0B0B0B] ml-2">
              {formattedDate}
            </Typography>
            <View className="w-1 h-1 rounded-full bg-[#DBD4CE] mx-3" />
            <Clock size={18} color="#BBAEA5" />
            <Typography variant="medium" size={13} className="text-[#0B0B0B] ml-2">
              {startTime}
            </Typography>
          </View>

          <View className="flex-row items-center">
            <MapPin size={18} color="#BBAEA5" />
            <Typography variant="medium" size={13} className="text-[#6B6B6B] ml-2" numberOfLines={1}>
              {booking.address || shop.location || 'At Salon'}
            </Typography>
          </View>

          <View className="flex-row items-center flex-wrap gap-2 mt-2 pt-2 border-t border-[#DBD4CE]/30">
            {booking.forWho && (
              <View className="px-2 py-0.5 rounded-md bg-[#FAF2EB] border border-[#F0DDCB]">
                <Typography variant="semibold" size={10} className="text-[#A85A21]">
                  For: {booking.forWho === 'kids' ? 'Kids 🧒' : booking.forWho === 'someone' ? 'Someone else 👥' : 'Me'}
                </Typography>
              </View>
            )}

            {/* Payment Method & Status Badge */}
            {booking.paymentMethod === 'ONLINE' ? (
              booking.status === 'CANCELLED' ? (
                booking.paymentStatus === 'REFUNDED' ? (
                  <View className="px-2 py-0.5 rounded-md bg-[#DCFCE7] border border-[#BBF7D0]">
                    <Typography variant="semibold" size={10} className="text-[#15803D]">
                      Refund Processed ✓
                    </Typography>
                  </View>
                ) : booking.paymentStatus === 'PAID' ? (
                  <View className="px-2 py-0.5 rounded-md bg-[#FEF9C3] border border-[#FEF08A]">
                    <Typography variant="semibold" size={10} className="text-[#854D0E]">
                      Refund Processing ⏳
                    </Typography>
                  </View>
                ) : (
                  <View className="px-2 py-0.5 rounded-md bg-[#F3F4F6] border border-[#E5E7EB]">
                    <Typography variant="semibold" size={10} className="text-[#4B5563]">
                      No Payment Required
                    </Typography>
                  </View>
                )
              ) : booking.paymentStatus === 'PAID' ? (
                <View className="px-2 py-0.5 rounded-md bg-[#DCFCE7] border border-[#BBF7D0]">
                  <Typography variant="semibold" size={10} className="text-[#15803D]">
                    Paid Online 💳
                  </Typography>
                </View>
              ) : booking.paymentStatus === 'FAILED' ? (
                <View className="px-2 py-0.5 rounded-md bg-[#FEE2E2] border border-[#FECACA]">
                  <Typography variant="semibold" size={10} className="text-[#DC2626]">
                    Payment Failed ⚠️
                  </Typography>
                </View>
              ) : (
                <View className="px-2 py-0.5 rounded-md bg-[#FEF9C3] border border-[#FEF08A]">
                  <Typography variant="semibold" size={10} className="text-[#854D0E]">
                    Payment Pending ⏳
                  </Typography>
                </View>
              )
            ) : (
              <View className="px-2 py-0.5 rounded-md bg-[#F3F4F6] border border-[#E5E7EB]">
                <Typography variant="semibold" size={10} className="text-[#4B5563]">
                  Pay at Salon 💵
                </Typography>
              </View>
            )}
          </View>
        </View>

        {booking.status !== 'CANCELLED' && booking.status !== 'COMPLETED' ? (
          <View className="flex-row gap-x-3">
            <TouchableOpacity
              onPress={() => onReschedule(booking.id)}
              className="flex-1 bg-white border border-[#BBAEA5] py-2.5 rounded-xl items-center justify-center"
            >
              <Typography variant="semibold" size={14} className="text-[#0B0B0B]">Reschedule</Typography>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onCancel(booking.id)}
              className="flex-1 bg-white border border-[#FEE2E2] py-2.5 rounded-xl items-center justify-center"
            >
              <Typography variant="semibold" size={14} className="text-[#DC2626]">Cancel</Typography>
            </TouchableOpacity>
          </View>
        ) : booking.status === 'COMPLETED' ? (
          <View className="flex-row gap-x-3">
            <TouchableOpacity
              onPress={() => onRebook(booking)}
              className="flex-1 bg-[#0B0B0B] py-2.5 rounded-xl items-center justify-center"
            >
              <Typography variant="semibold" size={14} color="#FFFFFF">Rebook</Typography>
            </TouchableOpacity>
            {!booking.isRated && (
              <TouchableOpacity
                onPress={() => onRate?.(booking)}
                className="flex-1 bg-white border border-[#8C4A1D] py-2.5 rounded-xl items-center justify-center"
              >
                <Typography variant="semibold" size={14} className="text-[#8C4A1D]">Rate Experience</Typography>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => onRebook(booking)}
            className="w-full bg-[#0B0B0B] py-2.5 rounded-xl items-center justify-center"
          >
            <Typography variant="semibold" size={14} color="#FFFFFF">Rebook</Typography>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};
