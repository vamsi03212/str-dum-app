import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Share, Keyboard } from 'react-native';
import { X, ChevronRight, Share2, CreditCard, Store, ShieldCheck } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import ModalUI from '@/common/components/ModalUI';
import OtpInput from '@/common/components/OtpInput';
import { useRouter, usePathname } from 'expo-router';
import { useAuthStore } from '@/features/auth/store/useAuthStore';
import { useToastStore } from '@/common/hooks/useToastStore';
// import { API } from '@/core/url'; // commented out for demo build
import { useExploreWizardStore } from '../store/useExploreWizardStore';
// import { useStripePayment } from '@/features/payment/hooks/useStripePayment'; // commented out for demo build
import { useBookingStore } from '@/features/booking/store/useBookingStore';

interface BookingConfirmationProps {
  open: boolean;
  onClose: () => void;
  salonName: string;
  totalPrice: string;
  date?: string;
  time?: string;
  specialRequests?: string;
  shopId: string;
  serviceIds: string[];
  locationType: string;
  address?: string;
}

export const BookingConfirmationBottomSheet = ({
  open,
  onClose,
  salonName,
  totalPrice,
  date,
  time,
  specialRequests,
  shopId,
  serviceIds,
  locationType,
  address
}: BookingConfirmationProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { forWho, selectedShop } = useExploreWizardStore();
  const { user, isAuthenticated } = useAuthStore();
  const [paymentMethod, setPaymentMethod] = useState<'now' | 'salon'>('salon');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const { show: showToast } = useToastStore();
  // const { processPayment } = useStripePayment(); // commented out for demo build
  const { addBooking } = useBookingStore();

  const isFreelancer = selectedShop?.category === 'FREELANCER';

  useEffect(() => {
    if (isFreelancer) {
      setPaymentMethod('now');
    }
  }, [isFreelancer, open]);

  const onShare = async () => {
    try {
      await Share.share({
        message: `I just booked a session at ${salonName} on Stryk!`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const resetState = () => {
    setShowOtp(false);
    setOtpCode("");
    setIsProcessing(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleConfirm = async () => {
    // If it's a home booking and we haven't shown OTP yet, show it
    if (locationType === 'home' && !showOtp) {
      setShowOtp(true);
      return;
    }

    // If showing OTP, validate it
    if (showOtp) {
      if (otpCode !== "123456") {
        showToast({
          title: "Invalid OTP",
          message: "Please enter the correct 6-digit verification code.",
          type: "error"
        });
        return;
      }
      Keyboard.dismiss();
    }

    if (isProcessing) return;
    setIsProcessing(true);

    // API call commented out for demo build — booking stored locally
    // const response = await API.post('/bookings', { shopId, serviceIds, appointmentDate, startTime, address, notes, forWho });
    // if (paymentMethod === 'now') { const paymentResult = await processPayment(booking.id); ... }

    try {
      // 1. Format appointment date
      const currentYear = new Date().getFullYear();
      let formattedDate = new Date().toISOString();
      if (date) {
        try {
          const dateParts = date.split(' ');
          formattedDate = dateParts.length >= 2
            ? new Date(`${dateParts[0]} ${dateParts[1]} ${currentYear}`).toISOString()
            : new Date(date).toISOString();
        } catch (_) {}
      }

      // 2. Map time slot to display string
      const timeMapping: Record<string, string> = {
        morning: '09:00 AM', afternoon: '01:00 PM', evening: '05:00 PM', flexible: '10:00 AM',
      };
      const firstTimeKey = time ? time.split(',')[0].trim().toLowerCase() : 'morning';
      const startTime = timeMapping[firstTimeKey] || '10:00 AM';

      // 3. Build dummy booking and add to local store
      const newBooking = {
        id: `booking-${Date.now()}`,
        shopId,
        shop: {
          name: salonName,
          images: selectedShop?.images || [],
          location: selectedShop?.location || address || '',
        },
        items: (selectedShop?.services || [])
          .filter((s: any) => serviceIds.includes(s.id))
          .map((s: any) => ({ name: s.name, price: s.price || 0 })),
        reschedules: [],
        appointmentDate: formattedDate,
        startTime,
        address: locationType === 'home' ? (address || '') : (selectedShop?.location || ''),
        status: 'CONFIRMED',
        forWho: forWho || 'me',
        paymentMethod: paymentMethod === 'now' ? 'ONLINE' : 'CASH',
        paymentStatus: paymentMethod === 'now' ? 'PAID' : 'PENDING',
        isRated: false,
      };

      addBooking(newBooking);
      handleClose();
      router.push('/explore/booking-success');
    } catch (err: any) {
      console.log("[BOOKING_DUMMY_ERROR]:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ModalUI
      open={open}
      onClose={handleClose}
      isBottomSheet
      padding={0}
    >
      <View className="bg-white rounded-t-[32px] pt-6 px-6 pb-2">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <Typography variant="bold" size={22} className="text-black">
            {showOtp ? 'Security Verification' : (isAuthenticated ? 'Check availability' : 'Almost there!')}
          </Typography>
          <TouchableOpacity
            onPress={handleClose}
            className="w-10 h-10 bg-background rounded-full items-center justify-center border border-border-color"
          >
            <X size={20} color="#0B0B0B" />
          </TouchableOpacity>
        </View>

        {!showOtp ? (
          <>
            {/* Date Section */}
            <View className="mb-4">
              <Typography variant="semibold" size={14} className="text-black mb-1">Date</Typography>
              <Typography variant="regular" size={15} className="text-text-secondary">
                {date || "Tomorrow, May 16"}
              </Typography>
              <View className="h-px bg-border-color mt-3" />
            </View>

            {/* Time Preference */}
            <View className="mb-4">
              <Typography variant="semibold" size={14} className="text-black mb-1">Time preference</Typography>
              <Typography variant="regular" size={15} className="text-text-secondary">
                {time || "Evening (17:00 – 20:00)"}
              </Typography>
              <View className="h-px bg-border-color mt-3" />
            </View>

            {/* Your Details - ONLY IF LOGGED IN */}
            {isAuthenticated && user && (
              <View className="mb-4">
                <Typography variant="semibold" size={14} className="text-black mb-1">Your details</Typography>
                <Typography variant="regular" size={15} className="text-text-secondary">{user.name}</Typography>
                <Typography variant="regular" size={15} className="text-text-secondary">{user.email}</Typography>
                <View className="h-px bg-border-color mt-3" />
              </View>
            )}

            {/* Special Requests */}
            {specialRequests && (
              <View className="mb-4">
                <Typography variant="semibold" size={14} className="text-black mb-1">Special requests</Typography>
                <Typography variant="regular" size={15} className="text-text-secondary">
                  {specialRequests}
                </Typography>
                <View className="h-px bg-border-color mt-3" />
              </View>
            )}

            {/* Payment section commented out for demo build */}
            {/* <View className="mb-6">
              <Typography variant="semibold" size={14} className="text-black mb-3">Payment</Typography>
              <View className="flex-row items-center flex-1">
                <Store size={18} color="#0B0B0B" className="mr-2" />
                <Typography variant="medium" size={14} className="text-black">Pay at salon</Typography>
              </View>
              <Typography variant="regular" size={12} className="text-text-secondary mt-2">
                Secure payment with card or TWINT
              </Typography>
              <View className="h-px bg-border-color mt-4" />
            </View> */}

            {/* Total */}
            <View className="flex-row justify-between items-center mb-4">
              <Typography variant="semibold" size={16} className="text-black">Total</Typography>
              <Typography variant="bold" size={18} className="text-black">{totalPrice}</Typography>
            </View>

            {/* Stryk Points card commented out for demo build */}
            {/* <View className="flex-row items-center justify-between px-4 py-3 rounded-2xl bg-[#FAF2EB] border border-[#F0DDCB] mb-6">
              <View>
                <Typography variant="semibold" size={12} className="text-[#A85A21] uppercase">Stryk Points</Typography>
                <Typography variant="bold" size={14} className="text-black">+75 pts</Typography>
              </View>
              <ChevronRight size={18} color="#A85A21" />
            </View> */}
          </>
        ) : (
          <View className="mb-10 items-center">
            <View className="w-16 h-16 bg-[#F7F4F2] rounded-full items-center justify-center mb-4">
              <ShieldCheck size={32} color="#BBAEA5" />
            </View>
            <Typography variant="bold" size={20} className="text-black text-center mb-2">Verify At-Home Service</Typography>
            <Typography variant="regular" size={14} className="text-text-secondary text-center mb-8">
              For your security, please enter the 6-digit verification code sent to your mobile.
            </Typography>

            <OtpInput code={otpCode} setCode={setOtpCode} />
          </View>
        )}

        {/* Action Buttons */}
        <View className="mb-2">
          {isAuthenticated ? (
            <>
              <TouchableOpacity
                className={`bg-[#0B0B0B] rounded-2xl py-4 items-center justify-center mb-3 ${isProcessing ? 'opacity-70' : ''}`}
                activeOpacity={0.8}
                onPress={handleConfirm}
                disabled={isProcessing}
              >
                <Typography variant="semibold" size={16} color="#FFFFFF">
                  {isProcessing ? "Processing..." : (showOtp ? "Verify & Confirm" : `Confirm booking ${totalPrice}`)}
                </Typography>
              </TouchableOpacity>

              {/* {!showOtp && (
                <TouchableOpacity
                  onPress={onShare}
                  className="flex-row bg-white border border-border-color rounded-2xl py-4 items-center justify-center"
                  activeOpacity={0.7}
                >
                  <Typography variant="semibold" size={16} className="text-black mr-2">
                    Share booking
                  </Typography>
                  <Share2 size={18} color="#0B0B0B" />
                </TouchableOpacity>
              )} */}
            </>
          ) : (
            <TouchableOpacity
              className="bg-[#0B0B0B] rounded-2xl py-4 items-center justify-center mb-3"
              activeOpacity={0.8}
              onPress={() => {
                useAuthStore.getState().setReturnPath(pathname);
                handleClose();
                router.replace('/(auth)/login-screen');
              }}
            >
              <Typography variant="semibold" size={16} color="#FFFFFF">
                Login to book
              </Typography>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ModalUI>
  );
};
