import { View, FlatList, StatusBar, ActivityIndicator, BackHandler } from "react-native";
import { Heart, Search } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ms, s, vs } from "react-native-size-matters";
import Typography from "@/common/components/Typography";
import ScreenHeader from "@/common/components/ScreenHeader";
import SearchInput from "@/common/components/SearchInput";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";
import SalonCard from "@/features/favorites/components/SalonCard";
import StatsPill from "@/features/favorites/components/StatsPill";
import EmptyState from "@/common/components/EmptyState";
import { useExploreWizardStore } from "@/features/explore-wizard/store/useExploreWizardStore";

const FavoritesScreen = () => {
  const router = useRouter();
  const { 
    favorites, 
    handleUnfavorite, 
    searchQuery, 
    setSearchQuery, 
    loadMore, 
    isFetchingMore,
    refresh
  } = useFavorites();

  const { setSelectedShop, setLocationType, setServiceType } = useExploreWizardStore();

  const handlePressShop = (favoriteItem: any) => {
    if (!favoriteItem.rawShop) return;
    
    // Set selected shop in explore wizard store
    setSelectedShop(favoriteItem.rawShop);
    
    // Set locationType based on the database ShopCategory enum
    const isFreelancer = favoriteItem.rawShop.category === 'FREELANCER';
    setLocationType(isFreelancer ? 'home' : 'salon');

    // Clear serviceType so that NO services are auto-selected or highlighted!
    setServiceType(null);

    // Navigate to salon-detail
    router.push({
      pathname: '/explore/salon-detail',
      params: { backTo: 'favorites' }
    });
  };

  // Fix: Explicitly handle system back button to prevent blank screen
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.navigate('/explore/discovery');
        }
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [router])
  );

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" />

      <ScreenHeader
        title="Favourites"
        onBack={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.navigate('/explore/discovery');
          }
        }}
        useSafeArea={false}
      />

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View className="px-4 py-2 mt-2">
              <SearchInput
                placeholder="Search saved salons..."
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            {favorites.length > 0 && <StatsPill count={favorites.length} />}
          </>
        }
        ListEmptyComponent={
          <EmptyState 
            title={searchQuery ? "No results found" : "No favorites yet"}
            message={searchQuery ? `We couldn't find any salon matching "${searchQuery}"` : "Save salons you love and book them instantly next time."}
            icon={searchQuery ? Search : Heart}
          />
        }
        renderItem={({ item }) => (
          <SalonCard
            item={item}
            onUnfavorite={handleUnfavorite}
            onPress={() => handlePressShop(item)}
          />
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isFetchingMore ? (
            <View className="py-4">
              <ActivityIndicator color="#BBAEA5" />
            </View>
          ) : null
        }
        onRefresh={refresh}
        refreshing={false}
        contentContainerStyle={{
          paddingBottom: 40,
          flexGrow: favorites.length === 0 ? 1 : undefined,
        }}
      />
    </SafeAreaView>
  );
};

export default FavoritesScreen;