import React from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import { Header } from '../components/Header';
import { LocationModeToggle } from '../components/LocationModeToggle';
import { TargetUserSelection } from '../components/TargetUserSelection';
import { ServiceTypeSelection } from '../components/ServiceTypeSelection';
import { LocationInput } from '../components/LocationInput';
import { WizardFooter } from '../components/WizardFooter';
import { LocationPermissionBottomSheet } from '@/common/components/LocationPermissionBottomSheet';
import { useExploreWizardStore } from '../store/useExploreWizardStore';

import { useNotificationStore } from '@/features/notifications/hooks/useNotificationStore';
import { useAuthStore } from '@/features/auth/store/useAuthStore';
import { NotificationService } from '@/services/notifications';
import { API } from '@/core/url';

import * as Location from 'expo-location';
import userService from '@/features/auth/services/user.service';

export const ExploreWizard = () => {
  const router = useRouter();
  const { pushToken } = useNotificationStore();
  const { isAuthenticated } = useAuthStore();
  const insets = useSafeAreaInsets();
  const { setLocation, setCoordinates, latitude } = useExploreWizardStore();
  const [showLocationSheet, setShowLocationSheet] = React.useState(false);

  React.useEffect(() => {
    if (isAuthenticated && pushToken) {
      NotificationService.syncTokenWithBackend(pushToken, API);
    }
  }, [isAuthenticated, pushToken]);

  React.useEffect(() => {
    const syncLocationOnMount = async () => {
      try {
        const { status } = await Location.getForegroundPermissionsAsync();
        if (status === 'granted') {
          const location = await Location.getCurrentPositionAsync({});
          const { latitude, longitude } = location.coords;
          
          setCoordinates(latitude, longitude);
          
          // Reverse geocode for the address display
          const [geo] = await Location.reverseGeocodeAsync({ latitude, longitude });
          if (geo) {
            setLocation(`${geo.city || geo.district || ''}, ${geo.country || ''}`);
          }

          // Silent update to DB if authenticated
          if (isAuthenticated) {
            userService.updateLocation(latitude, longitude);
          }
        } else if (!latitude) {
          // If not granted and no lat in store, show sheet after delay
          setTimeout(() => setShowLocationSheet(true), 1500);
        }
      } catch (e) {
        console.log('Location sync error:', e);
      }
    };

    syncLocationOnMount();
  }, [isAuthenticated]);

  const handlePermissionGranted = (lat: number, lng: number, address: string) => {
    setCoordinates(lat, lng);
    setLocation(address);
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#F7F4F2]">
      <StatusBar style="dark" />
      <Header />

      <ScrollView
        className="flex-1 px-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="mt-2 mb-4">
          <Typography variant="semibold" size={24} className="text-black">
            Find your perfect match
          </Typography>
          <Typography variant="regular" size={14} className="text-text-secondary mt-1">
            A few quick details to personalize your recommendations.
          </Typography>
        </View>

        <View>
          <Typography variant="semibold" size={15} className="text-black mb-3">
            Where should the service happen?
          </Typography>
          <LocationModeToggle />

          <Typography variant="semibold" size={15} className="text-black mb-3">
            Who is this for?
          </Typography>
          <TargetUserSelection />

          <Typography variant="semibold" size={15} className="text-black mb-3">
            What service are you looking for?
          </Typography>
          <ServiceTypeSelection />

          <Typography variant="semibold" size={15} className="text-black mb-3">
            Where are you?
          </Typography>
          <LocationInput onActionPress={() => setShowLocationSheet(true)} />
        </View>
      </ScrollView>

      <View 
        className="px-4 bg-[#F7F4F2] border-t border-[#E5E5E5]/50"
        style={{ paddingBottom: Math.max(insets.bottom, 24), paddingTop: 16 }}
      >
        <WizardFooter
          pointsText="1,250"
          onPress={() => router.navigate('/explore/schedule')}
        />
      </View>

      <LocationPermissionBottomSheet
        open={showLocationSheet}
        onClose={() => setShowLocationSheet(false)}
        onPermissionGranted={handlePermissionGranted}
      />
    </SafeAreaView>
  );
};
