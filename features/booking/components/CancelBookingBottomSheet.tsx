import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { AlertCircle, X } from 'lucide-react-native';
import ModalUI from '@/common/components/ModalUI';
import Typography from '@/common/components/Typography';

interface CancelBookingBottomSheetProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  booking: any;
}

export const CancelBookingBottomSheet = ({
  open,
  onClose,
  onConfirm,
  booking,
}: CancelBookingBottomSheetProps) => {
  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet>
      <View className="pb-2">
        {/* Close Button */}
        <TouchableOpacity
          onPress={onClose}
          className="absolute right-0 top-0 z-10 w-8 h-8 items-center justify-center bg-gray-100 rounded-full"
        >
          <X size={18} color="#6B6B6B" />
        </TouchableOpacity>

        {/* Icon & Title */}
        <View className="items-center mb-6 mt-2">
          <View className="w-16 h-16 bg-[#FEE2E2] rounded-full items-center justify-center mb-4">
            <AlertCircle size={32} color="#DC2626" />
          </View>
          <Typography variant="bold" size={20} className="text-black text-center">
            Cancel Appointment?
          </Typography>
          
          {booking?.paymentMethod === 'ONLINE' && booking?.paymentStatus === 'PAID' ? (
            <View className="mt-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-4 w-full">
              <Typography variant="bold" size={13} className="text-[#92400E] mb-1">
                ⚠️ Refund Policy Notice
              </Typography>
              <Typography variant="semibold" size={13} className="text-[#78350F] leading-5">
                Since you paid CHF {booking.totalAmount?.toLocaleString()} online, your refund will be processed and credited back to your account within 3-5 business days.
              </Typography>
            </View>
          ) : (
            <Typography variant="regular" size={14} className="text-text-secondary text-center mt-2 px-4">
              Are you sure you want to cancel this booking? This action cannot be undone.
            </Typography>
          )}
        </View>

        {/* Info Card */}
        {/* <View className="bg-[#F7F4F2] rounded-2xl p-4 mb-6 border border-[#E5E5E5]">
          <Typography variant="medium" size={13} className="text-[#6B6B6B] text-center italic">
            "Professional will be notified about this cancellation."
          </Typography>
        </View> */}

        {/* Action Buttons */}
        <View className="gap-y-3">
          <TouchableOpacity
            onPress={onConfirm}
            className="bg-[#DC2626] rounded-2xl py-4 items-center justify-center"
            activeOpacity={0.8}
          >
            <Typography variant="semibold" size={16} color="#FFFFFF">
              Yes, Cancel Appointment
            </Typography>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onClose}
            className="bg-white border border-[#E5E5E5] rounded-2xl py-4 items-center justify-center"
            activeOpacity={0.7}
          >
            <Typography variant="semibold" size={16} className="text-black">
              Keep Booking
            </Typography>
          </TouchableOpacity>
        </View>
      </View>
    </ModalUI>
  );
};
