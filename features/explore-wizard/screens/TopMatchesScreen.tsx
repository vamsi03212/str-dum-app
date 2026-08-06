import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, SlidersHorizontal, Heart, Star, Search, X } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import { TopMatchesFooter } from '../components/TopMatchesFooter';
import { TopMatchesHeader } from '../components/TopMatchesHeader';
import { TopMatchesFilters } from '../components/TopMatchesFilters';
import { MatchCard } from '../components/MatchCard';
import ModalUI from '@/common/components/ModalUI';

import { useFocusEffect } from 'expo-router';
import { useExploreWizardStore } from '../store/useExploreWizardStore';
import { Professional } from '../types/explore';
import { useEffect, useState, useCallback } from 'react';
import { useAuthStore } from '@/features/auth/store/useAuthStore';
import { useFavoriteStore } from '@/features/favorites/store/useFavoriteStore';
import { LocationPermissionBottomSheet } from '@/common/components/LocationPermissionBottomSheet';
import { useExploreMatches } from '../hooks/useExploreMatches';
import SearchInput from '@/common/components/SearchInput';
import EmptyState from '@/common/components/EmptyState';
import { DUMMY_SHOPS } from '../data/dummyShops';

export const TopMatchesScreen = () => {
  const router = useRouter();
  const { shops, latitude, setCoordinates, setLocation } = useExploreWizardStore();
  const { isAuthenticated } = useAuthStore();
  const { fetchFavoriteIds } = useFavoriteStore();
  const { fetchMatches } = useExploreMatches();

  const [showLocationSheet, setShowLocationSheet] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     fetchFavoriteIds();
  //   }
  // }, [isAuthenticated]);

  // useFocusEffect(
  //   useCallback(() => {
  //     if (!latitude) {
  //       const timer = setTimeout(() => {
  //         setShowLocationSheet(true);
  //       }, 800);
  //       return () => clearTimeout(timer);
  //     }
  //   }, [latitude])
  // );

  // const handlePermissionGranted = (lat: number, lng: number, address: string) => {
  //   setCoordinates(lat, lng);
  //   setLocation(address);
  //   fetchMatches(3);
  // };

  // const handleApplyFilters = () => {
  //   setIsFilterModalOpen(false);
  //   fetchMatches(3);
  // };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#F7F4F2]">
      <StatusBar style="dark" />

      <TopMatchesHeader />

      <ScrollView
        className="flex-1 mt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="px-6 pb-20">

          {/* Using dummy data for display — swap DUMMY_SHOPS with shops from store when live */}
          {DUMMY_SHOPS.map((shop: Professional) => (
            <MatchCard key={shop.id} match={shop} />
          ))}

          {/* Not satisfied section */}
          <View className="mt-4 p-5  rounded-2xl border border-[#E5E5E5] items-center">
            <Search size={20} color="#BBAEA5" />
            <Typography variant="semibold" size={16} className="text-[#0B0B0B] text-center mt-2">
              Not satisfied?
            </Typography>
            <Typography variant="regular" size={14} className="text-[#6B6B6B] text-center mt-1 mb-4 px-2">
              Browse all salons and professionals near your location.
            </Typography>
            <TouchableOpacity
              onPress={() => router.push('/explore/discovery')}
              className="bg-[#0B0B0B] rounded-2xl h-[45px] px-8 items-center justify-center flex-row gap-2 w-full"
              activeOpacity={0.8}
            >
              <Typography variant="semibold" size={14} color="#FFFFFF">
                Explore All
              </Typography>
              <ChevronRight size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>

      {/* Advanced Filters Bottom Sheet */}
      {/* <ModalUI
        open={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        isBottomSheet
        padding={0}
      >
        <View className="bg-background rounded-t-3xl pt-6 px-6 pb-10">
          <View className="flex-row justify-between items-center mb-4">
            <Typography variant="bold" size={22} className="text-black">
              Filters
            </Typography>
            <TouchableOpacity
              onPress={() => setIsFilterModalOpen(false)}
              className="w-10 h-10 bg-white rounded-full items-center justify-center border border-border-color"
            >
              <X size={20} color="#0B0B0B" />
            </TouchableOpacity>
          </View>
          <View className="mb-4">
            <Typography variant="semibold" size={16} className="text-black mb-4">
              Distance
            </Typography>
            <View className="flex-row flex-wrap">
              {['< 2km', '2 - 5km', '5 - 10km', 'Anywhere'].map((dist) => (
                <TouchableOpacity
                  key={dist}
                  className="bg-white border border-border-color rounded-xl px-4 py-3 mr-3 mb-3"
                >
                  <Typography variant="medium" size={13} className="text-black">{dist}</Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View className="mb-4">
            <Typography variant="semibold" size={16} className="text-black mb-4">
              Price Range
            </Typography>
            <View className="flex-row flex-wrap">
              {['CHF', 'CHF+', 'CHF++', 'CHF+++'].map((price) => (
                <TouchableOpacity
                  key={price}
                  className="bg-white border border-border-color rounded-xl px-6 py-3 mr-3 mb-3"
                >
                  <Typography variant="semibold" size={14} className="text-black">{price}</Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View className="mb-6">
            <Typography variant="semibold" size={16} className="text-black mb-4">
              Minimum Rating
            </Typography>
            <View className="flex-row items-center justify-between bg-white border border-border-color rounded-2xl p-4">
              <Typography variant="medium" size={14} className="text-black">4.0 Stars & above</Typography>
              <View className="w-5 h-5 rounded-full border-2 border-[#0B0B0B] items-center justify-center">
                <View className="w-2.5 h-2.5 rounded-full bg-[#0B0B0B]" />
              </View>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => setIsFilterModalOpen(false)}
            className="bg-[#0B0B0B] rounded-2xl py-4 items-center justify-center"
            activeOpacity={0.9}
          >
            <Typography variant="semibold" size={16} color="#FFFFFF">
              Apply Filters
            </Typography>
          </TouchableOpacity>
        </View>
      </ModalUI> */}

      {/* <LocationPermissionBottomSheet
        open={showLocationSheet}
        onClose={() => setShowLocationSheet(false)}
        onPermissionGranted={handlePermissionGranted}
      /> */}
    </SafeAreaView>
  );
};
