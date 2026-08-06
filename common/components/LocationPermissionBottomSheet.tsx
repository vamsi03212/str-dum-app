import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { MapPin, X, Settings } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import ModalUI from '@/common/components/ModalUI';
import * as Location from 'expo-location';
import * as Linking from 'expo-linking';
import userService from '@/features/auth/services/user.service';
import { useAuthStore } from '@/features/auth/store/useAuthStore';

interface LocationPermissionBottomSheetProps {
  open: boolean;
  onClose: () => void;
  onPermissionGranted: (lat: number, lng: number, address: string) => void;
}

export const LocationPermissionBottomSheet = ({
  open,
  onClose,
  onPermissionGranted,
}: LocationPermissionBottomSheetProps) => {
  const { isAuthenticated } = useAuthStore();
  const [isRequesting, setIsRequesting] = React.useState(false);
  const [isDeniedAgain, setIsDeniedAgain] = React.useState(false);

  const requestPermission = async () => {
    setIsRequesting(true);
    try {
      const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = location.coords;
        
        // Update in DB if authenticated
        if (isAuthenticated) {
          userService.updateLocation(latitude, longitude);
        }

        let address = 'Current Location';
        try {
          const [geo] = await Location.reverseGeocodeAsync({ latitude, longitude });
          if (geo) {
            address = `${geo.city || geo.district || ''}, ${geo.country || ''}`;
          }
        } catch (e) {
          console.log('Reverse geocode error:', e);
        }

        onPermissionGranted(latitude, longitude, address);
        onClose();
      } else {
        if (!canAskAgain || isDeniedAgain) {
          setIsDeniedAgain(true);
        } else {
          setIsDeniedAgain(true);
        }
      }
    } catch (error) {
      console.log('Location permission error:', error);
    } finally {
      setIsRequesting(false);
    }
  };

  const openSettings = () => {
    Linking.openSettings();
    onClose();
  };

  return (
    <ModalUI open={open} onClose={onClose} isBottomSheet padding={0}>
      <View className="bg-white rounded-t-[40px] pt-4 px-6 relative overflow-hidden">
        {/* Close Button */}
        <TouchableOpacity
          onPress={onClose}
          className="absolute right-6 top-8 w-10 h-10 bg-secondary/30 rounded-full items-center justify-center z-50"
        >
          <X size={20} color="#0B0B0B" />
        </TouchableOpacity>

        {/* Handle bar */}
        <View className="items-center mb-6">
          <View className="w-12 h-1.5 bg-[#E5E5E5] rounded-full" />
        </View>

        <View className="items-center mb-10 mt-6">
          {/* Circular Image Placeholder */}
          <View className="w-48 h-48 rounded-full border-2 border-secondary/20 overflow-hidden mb-8 items-center justify-center bg-secondary/10">
            <View className="w-full h-full bg-[#FAF2EB] items-center justify-center">
              {isDeniedAgain ? (
                <Settings size={48} color="#0B0B0B" opacity={0.3} />
              ) : (
                <MapPin size={48} color="#0B0B0B" opacity={0.2} />
              )}
            </View>
          </View>

          <Typography variant="bold" size={26} className="text-black text-center mb-3">
            {isDeniedAgain ? 'Location Required' : 'Enable Location'}
          </Typography>

          <Typography variant="regular" size={15} className="text-text-secondary text-center leading-6 px-6">
            {isDeniedAgain
              ? "Sorry, we can't find the best salons without your location. Please enable it in settings to continue."
              : "Find the best beauty professionals and salons near you for the perfect match."}
          </Typography>
        </View>

        <View className="flex-col gap-3 mb-6">
          {isDeniedAgain ? (
            <TouchableOpacity
              onPress={openSettings}
              activeOpacity={0.8}
              className="bg-[#0B0B0B] h-[45px] rounded-2xl items-center justify-center flex-row"
            >
              <Typography variant="semibold" size={16} color="#FFFFFF">
                Open App Settings
              </Typography>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={requestPermission}
              disabled={isRequesting}
              activeOpacity={0.8}
              className="bg-[#0B0B0B] h-[45px] rounded-2xl items-center justify-center flex-row"
            >
              <Typography variant="semibold" size={16} color="white">
                {isRequesting ? 'Accessing...' : 'Use current location'}
              </Typography>
            </TouchableOpacity>
          )}

          {/* <TouchableOpacity
            onPress={onClose}
            activeOpacity={0.6}
            className="h-[45px] rounded-2xl items-center justify-center"
          >
            <Typography variant="semibold" size={15} className="text-text-secondary underline">
              {isDeniedAgain ? 'Close' : 'Enter location manually'}
            </Typography>
          </TouchableOpacity> */}
        </View>
      </View>
    </ModalUI>
  );
};
