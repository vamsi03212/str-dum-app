import React from 'react';
import { View, TouchableOpacity, Image, Dimensions } from 'react-native';
import { X } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import ModalUI from '@/common/components/ModalUI';
import { useRouter, usePathname } from 'expo-router';
import { useAuthStore } from '@/features/auth/store/useAuthStore';

interface LoginPromptModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const LoginPromptModal = ({
  open,
  onClose,
  title = "Unlock Your Calendar",
  message = "Please sign in to view your upcoming appointments and manage your bookings."
}: LoginPromptModalProps) => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <ModalUI
      open={open}
      onClose={onClose}
      padding={0}
      isBottomSheet
      height={SCREEN_HEIGHT * 0.58}
    >
      <View className="flex-1 bg-white pt-6 px-6 relative">
        {/* Close Button */}
        <TouchableOpacity
          onPress={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-background rounded-full items-center justify-center border border-border-color z-10"
        >
          <X size={20} color="#0B0B0B" />
        </TouchableOpacity>

        {/* Content */}
        <View className="flex-1 items-center justify-center -mt-6">
          <View className="w-[180px] h-[180px] rounded-full bg-[#FAF2EB] items-center justify-center mb-8 overflow-hidden border-4 border-white shadow-sm">
            <Image
              source={require('@/assets/images/at-home.png')}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>

          <Typography variant="bold" size={24} className="text-black text-center mb-3 leading-tight">
            {title}
          </Typography>

          <Typography variant="medium" size={15} className="text-text-secondary text-center px-4 mb-6">
            {message}
          </Typography>
        </View>

        {/* Action Button */}
        <View className="pb-8">
          <TouchableOpacity
            className="w-full bg-[#0B0B0B] py-4 rounded-2xl items-center justify-center"
            activeOpacity={0.8}
            onPress={() => {
              useAuthStore.getState().setReturnPath(pathname);
              onClose();
              router.replace('/(auth)/login-screen');
            }}
          >
            <Typography variant="bold" size={16} color="#FFFFFF">
              Login to continue
            </Typography>
          </TouchableOpacity>
        </View>
      </View>
    </ModalUI>
  );
};
