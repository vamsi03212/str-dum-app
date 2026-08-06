import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { API } from '@/core/url';

interface FavoriteState {
  favoriteIds: string[];
  favoriteShops: any[];
  isLoading: boolean;
  fetchFavoriteIds: () => Promise<void>;
  toggleFavorite: (shopId: string, shopData?: any) => Promise<boolean>;
  isFavorite: (shopId: string) => boolean;
}

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      favoriteShops: [],
      isLoading: false,

      fetchFavoriteIds: async () => {
        // Dummy: IDs are already in local persisted store — no API needed
        // try {
        //   set({ isLoading: true });
        //   const response = await API.get('/favorites/ids');
        //   if (response.data.success) {
        //     set({ favoriteIds: response.data.favoriteIds });
        //   }
        // } catch (error) {
        //   console.error('Fetch favorite IDs error:', error);
        // } finally {
        //   set({ isLoading: false });
        // }
      },

      toggleFavorite: async (shopId: string, shopData?: any) => {
        const { favoriteIds, favoriteShops } = get();
        const alreadyFav = favoriteIds.includes(shopId);
        if (alreadyFav) {
          set({
            favoriteIds: favoriteIds.filter((id) => id !== shopId),
            favoriteShops: favoriteShops.filter((s) => s.id !== shopId),
          });
        } else {
          set({
            favoriteIds: [...favoriteIds, shopId],
            favoriteShops: shopData ? [...favoriteShops, shopData] : favoriteShops,
          });
        }
        return true;
        // try {
        //   const response = await API.post(`/favorites/toggle/${shopId}`);
        //   if (response.data.success) {
        //     const { isFavorite } = response.data;
        //     set((state) => ({
        //       favoriteIds: isFavorite
        //         ? [...state.favoriteIds, shopId]
        //         : state.favoriteIds.filter((id) => id !== shopId),
        //     }));
        //     return true;
        //   }
        //   return false;
        // } catch (error) {
        //   console.error('Toggle favorite error:', error);
        //   return false;
        // }
      },

      isFavorite: (shopId: string) => {
        return get().favoriteIds.includes(shopId);
      },
    }),
    {
      name: 'stryk-favorites',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
