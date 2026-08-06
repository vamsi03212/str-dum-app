import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter, useFocusEffect } from 'expo-router';
import { Search, ChevronLeft, MapPin, X, Star } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import { MatchCard } from '../components/MatchCard';
import { useExploreWizardStore } from '../store/useExploreWizardStore';
import { useExploreMatches } from '../hooks/useExploreMatches';
import { useFavoriteStore } from '@/features/favorites/store/useFavoriteStore';
import { useAuthStore } from '@/features/auth/store/useAuthStore';
import SearchInput from '@/common/components/SearchInput';
import EmptyState from '@/common/components/EmptyState';
import { Professional } from '../types/explore';
import { ms } from 'react-native-size-matters';
import ScreenHeader from '@/common/components/ScreenHeader';
import ModalUI from '@/common/components/ModalUI';
import { DUMMY_SHOPS } from '../data/dummyShops';

export const AllDiscoveryScreen = () => {
  const router = useRouter();
  const wizardLocationType = useExploreWizardStore((state) => state.locationType);
  // const { fetchDiscovery } = useExploreMatches();
  // const { fetchFavoriteIds } = useFavoriteStore();
  // const { isAuthenticated } = useAuthStore();

  // useFocusEffect(
  //   useCallback(() => {
  //     if (isAuthenticated) {
  //       fetchFavoriteIds();
  //     }
  //   }, [isAuthenticated])
  // );

  // Using dummy data — swap with live state when ready
  const [shops, setShops] = useState<Professional[]>(DUMMY_SHOPS);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalShops, setTotalShops] = useState(DUMMY_SHOPS.length);

  // Filter States
  const [locationType, setLocationType] = useState<'any' | 'salon' | 'home'>('any');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [minRating, setMinRating] = useState<number | undefined>(undefined);
  const [maxDistance, setMaxDistance] = useState<number | undefined>(undefined);
  const [tempLocationType, setTempLocationType] = useState<'any' | 'salon' | 'home'>('any');
  const [tempRating, setTempRating] = useState<number | undefined>(undefined);
  const [tempDistance, setTempDistance] = useState<number | undefined>(undefined);

  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  // const loadData = useCallback(async (pageNum: number, isRefresh = false, options: any = {}) => {
  //   if (pageNum > totalPages && !isRefresh) return;
  //   setLoading(true);
  //   const activeLocation = options.locationType !== undefined ? options.locationType : locationType;
  //   const result = await fetchDiscovery({
  //     limit: 10,
  //     page: pageNum,
  //     locationType: activeLocation,
  //     search: options.query !== undefined ? options.query : searchQuery,
  //     rating: options.rating !== undefined ? options.rating : minRating,
  //     maxDistance: options.distance !== undefined ? options.distance : maxDistance,
  //   });
  //   if (result.success && result.shops) {
  //     if (isRefresh) {
  //       setShops(result.shops);
  //     } else {
  //       setShops(prev => [...prev, ...result.shops]);
  //     }
  //     setTotalPages(result.totalPages || 1);
  //     setTotalShops(result.total || 0);
  //     setPage(pageNum);
  //   }
  //   setLoading(false);
  //   setRefreshing(false);
  // }, [fetchDiscovery, searchQuery, minRating, maxDistance, totalPages, locationType]);

  // useEffect(() => {
  //   loadData(1, true);
  // }, [locationType, minRating, maxDistance]);

  const handleRefresh = () => {
    // setRefreshing(true);
    // loadData(1, true);
  };

  const handleLoadMore = () => {
    // if (!loading && page < totalPages) {
    //   loadData(page + 1);
    // }
  };

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    const q = text.toLowerCase().trim();
    const filtered = q
      ? DUMMY_SHOPS.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.location.toLowerCase().includes(q) ||
            s.categories.some((c) => c.name.toLowerCase().includes(q))
        )
      : DUMMY_SHOPS;
    setShops(filtered);
    setTotalShops(filtered.length);
  };

  const applyFilters = () => {
    setLocationType(tempLocationType);
    setMinRating(tempRating);
    setMaxDistance(tempDistance);
    setIsFilterModalOpen(false);
    // loadData(1, true, { locationType: tempLocationType, rating: tempRating, distance: tempDistance });
  };

  const clearFilters = () => {
    setTempLocationType('any');
    setTempRating(undefined);
    setTempDistance(undefined);
    setLocationType('any');
    setMinRating(undefined);
    setMaxDistance(undefined);
    setIsFilterModalOpen(false);
  };

  const renderHeader = () => (
    <View className="px-6 pt-2">
      {totalShops > 0 && (
        <View className="flex-row justify-between items-center mb-2">
          <Typography variant="semibold" size={16} className="text-[#0B0B0B]">
            {totalShops} results found
          </Typography>
        </View>
      )}
    </View>
  );

  const renderFooter = () => {
    if (!loading) return <View className="h-10" />;
    return (
      <View className="py-6">
        <ActivityIndicator color="#BBAEA5" />
      </View>
    );
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#F7F4F2]">
      <StatusBar style="dark" />

      <ScreenHeader
        title="Discovery"
        onBack={() => router.back()}
        useSafeArea={false}
      />

      {/* Search outside FlatList so keyboard never closes on re-render */}
      <View className="px-6 pt-4 pb-2">
        <SearchInput
          placeholder="Search salons & professionals..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={shops}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="px-6 mb-1">
            <MatchCard match={item} />
          </View>
        )}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#BBAEA5" />
        }
        ListEmptyComponent={
          !loading ? (
            <View className="mt-12 px-6">
              <EmptyState
                icon={Search}
                title="No professionals found"
                message={`Try adjusting your search or filters.`}
              />
            </View>
          ) : null
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Filter Bottom Sheet */}
      <ModalUI
        open={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        isBottomSheet
        padding={0}
      >
        <View className="bg-white rounded-t-3xl pt-6 px-6 pb-10">
          {/* Header */}
          <View className="flex-row justify-between items-center mb-6">
            <Typography variant="bold" size={20}>Filters</Typography>
            <View className="flex-row items-center gap-4">
              <TouchableOpacity onPress={clearFilters} activeOpacity={0.7}>
                <Typography variant="semibold" size={14} color="#E24B4A">Clear All</Typography>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setIsFilterModalOpen(false)}>
                <X size={20} color="#0B0B0B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Location Type Filter */}
          <View className="mb-6">
            <Typography variant="semibold" size={15} className="mb-3">Service Location</Typography>
            <View className="flex-row gap-3">
              {['any', 'salon', 'home'].map((type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setTempLocationType(type as any)}
                  className={`px-6 py-2.5 rounded-full border ${tempLocationType === type
                    ? 'bg-[#BBAEA5] border-[#BBAEA5]'
                    : 'bg-white border-[#E5E5E5]'
                    }`}
                >
                  <Typography
                    variant="medium"
                    size={13}
                    color={tempLocationType === type ? '#FFFFFF' : '#0B0B0B'}
                  >
                    {type === 'any' ? 'Any' : type === 'salon' ? 'At a Salon' : 'At Home'}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Rating Filter */}
          <View className="mb-6">
            <Typography variant="semibold" size={15} className="mb-3">Minimum Rating</Typography>
            <View className="flex-row flex-wrap gap-3">
              {[undefined, 3, 4, 4.5].map((rating) => (
                <TouchableOpacity
                  key={String(rating)}
                  onPress={() => setTempRating(rating)}
                  className={`px-4 py-2 rounded-xl border flex-row items-center gap-1.5 ${tempRating === rating
                    ? 'bg-[#BBAEA5] border-[#BBAEA5]'
                    : 'bg-white border-[#E5E5E5]'
                    }`}
                >
                  {rating && <Star size={12} color={tempRating === rating ? '#FFF' : '#C49B7A'} fill={tempRating === rating ? '#FFF' : '#C49B7A'} />}
                  <Typography
                    variant="medium"
                    size={13}
                    color={tempRating === rating ? '#FFFFFF' : '#0B0B0B'}
                  >
                    {rating ? `${rating}+ Stars` : 'Any Rating'}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Distance Filter */}
          <View className="mb-8">
            <Typography variant="semibold" size={15} className="mb-3">Distance Range</Typography>
            <View className="flex-row flex-wrap gap-3">
              {[undefined, 2, 5, 10, 20].map((dist) => (
                <TouchableOpacity
                  key={String(dist)}
                  onPress={() => setTempDistance(dist)}
                  className={`px-4 py-2 rounded-xl border ${tempDistance === dist
                    ? 'bg-[#BBAEA5] border-[#BBAEA5]'
                    : 'bg-white border-[#E5E5E5]'
                    }`}
                >
                  <Typography
                    variant="medium"
                    size={13}
                    color={tempDistance === dist ? '#FFFFFF' : '#0B0B0B'}
                  >
                    {dist ? `< ${dist} km` : 'Anywhere'}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Apply Button */}
          <TouchableOpacity
            onPress={applyFilters}
            className="bg-[#0B0B0B] rounded-2xl h-[45px] items-center justify-center shadow-sm"
            activeOpacity={0.8}
          >
            <Typography variant="semibold" size={15} color="#FFFFFF">
              Apply Filters
            </Typography>
          </TouchableOpacity>
        </View>
      </ModalUI>
    </SafeAreaView>
  );
};
